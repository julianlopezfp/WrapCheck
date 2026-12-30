import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluarCurvatura } from "../src/curvatura.mjs";

const csv = readFileSync(new URL("../docs/datos/casos.csv", import.meta.url), "utf8");
const [cabecera, ...filas] = csv.trim().split(/\r?\n/);
assert.equal(cabecera, "id,ancho_mm,diametro_mm,barras,resultado,grados");
assert.equal(filas.length, 19);

for (const fila of filas) {
  // WC-02 solo entrecomilla medidas con coma decimal.
  const campos = fila.replace(/"(\d+),(\d+)"/g, "$1;$2").split(",").map(x => x.replace(";", ","));
  assert.equal(campos.length, 6);
  const [id, ancho, diametro_mm, barras, resultado, grados] = campos;
  test(id + " · " + resultado, () => {
    const ancho_mm = ancho === "10*pi" ? 10 * Math.PI : ancho === "40*pi" ? 40 * Math.PI : ancho;
    const r = evaluarCurvatura({ ancho_mm, diametro_mm, barras });
    assert.equal(r.resultado, resultado);
    assert.equal(r.valido, id.startsWith("G"));
    assert.ok(r.mensaje.length > 0);
    if (!grados) assert.equal(r.grados, null);
    else assert.ok(Math.abs(r.grados - Number(grados)) < 1e-6);
  });
}

const base = { ancho_mm: 30, diametro_mm: 40, barras: "paralelas" };

test("El formato manual no admite expresiones ni conversiones implícitas", () => {
  for (const ancho_mm of [null, true, [30], NaN, Infinity, " ", "10*pi", "30mm", "1e2", "0x20", "3,0.5"]) {
    assert.equal(evaluarCurvatura({ ...base, ancho_mm }).resultado, "error_ancho");
  }
  assert.deepEqual(evaluarCurvatura({ ...base, ancho_mm: " 30,0 " }), evaluarCurvatura(base));
});

test("El límite distingue la recomendación de la obligación de girar", () => {
  const entrada = { ...base, diametro_mm: 60, ancho_mm: 10 * Math.PI };
  const limite = evaluarCurvatura(entrada);
  assert.equal(limite.grados, 30);
  assert.match(limite.mensaje, /recomienda girar/);
  assert.match(evaluarCurvatura(base).mensaje, /Gira el código 90°/);
  for (const [factor, esperado] of [[1 - Number.EPSILON, "inferior"], [1 + Number.EPSILON, "superior"]]) {
    const r = evaluarCurvatura({ ...entrada, ancho_mm: entrada.ancho_mm * factor });
    assert.equal(r.resultado, esperado);
  }
});

test("La vuelta completa solo restringe el ancho circunferencial", () => {
  const entrada = { ...base, ancho_mm: 130 };
  assert.equal(evaluarCurvatura(entrada).resultado, "vuelta_completa");
  assert.equal(evaluarCurvatura({ ...entrada, barras: "perpendiculares" }).resultado, "escalera");
});

test("Una proporción que se reduce a cero no da un falso cumplimiento", () => {
  const r = evaluarCurvatura({ ...base, ancho_mm: Number.MIN_VALUE });
  assert.equal(r.valido, false);
  assert.equal(r.resultado, "fuera_de_alcance");
  assert.equal(r.grados, null);
});

test("En escalera también se validan las medidas antes de descartar el ángulo", () => {
  const escalera = { ...base, barras: "perpendiculares" };
  for (const valor of [0, -1, "", NaN, Infinity, "3,2.1"]) {
    assert.equal(evaluarCurvatura({ ...escalera, diametro_mm: valor }).resultado, "error_diametro");
    assert.equal(evaluarCurvatura({ ...escalera, ancho_mm: valor }).resultado, "error_ancho");
  }
});

test("El mismo cociente conserva el diagnóstico al escalar las medidas", () => {
  const referencia = evaluarCurvatura(base);
  for (const factor of [0.5, 2, 10]) {
    const r = evaluarCurvatura({ ...base, ancho_mm: 30 * factor, diametro_mm: 40 * factor });
    assert.equal(r.resultado, referencia.resultado);
    assert.equal(r.grados, referencia.grados);
  }
});

test("Los dos casos próximos que se muestran como 30,00° exigen decisiones opuestas", () => {
  const evaluar = diametro_mm => evaluarCurvatura({ ...base, diametro_mm });
  const a = evaluar("57,29");
  const b = evaluar("57.30");
  assert.equal(a.grados.toFixed(2), "30.00");
  assert.equal(b.grados.toFixed(2), "30.00");
  assert.equal(a.resultado, "superior");
  assert.equal(b.resultado, "inferior");
});

test("Una entrada incompleta no devuelve medidas ni un diagnóstico anterior", () => {
  const anterior = evaluarCurvatura(base);
  for (const barras of [undefined, null, " ", "oblicuas"]) {
    const r = evaluarCurvatura({ ...base, barras });
    assert.equal(r.valido, false);
    assert.equal(r.grados, null);
    assert.equal(r.medidas, undefined);
  }
  assert.equal(anterior.resultado, "superior");
});
