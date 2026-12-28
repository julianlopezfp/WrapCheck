import { readFileSync as file } from "node:fs";
import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import mu from "mupdf";
import { prepareZXingModule, readBarcodes } from "zxing-wasm/reader";
import lib from "@zxing/library";
prepareZXingModule({
  overrides: {
    wasmBinary: file("node_modules/zxing-wasm/dist/reader/zxing_reader.wasm"),
  },
});
for (const name of ["etiquetas", "seleccion"]) {
  const data = file("../../docs/datos/" + name + ".pdf");
  const task = getDocument({
    data: new Uint8Array(data),
    useSystemFonts: true,
  });
  const doc = await task.promise;
  const md = mu.Document.openDocument(data, "application/pdf");
  for (let i = 0; i < doc.numPages; i++) {
    const page = await doc.getPage(i + 1),
      scale = 300 / 72,
      viewport = page.getViewport({ scale });
    const ctx = createCanvas(
      Math.ceil(viewport.width),
      Math.ceil(viewport.height),
    ).getContext("2d");
    await page.render({ canvasContext: ctx, viewport }).promise;
    const pix = md
      .loadPage(i)
      .toPixmap(mu.Matrix.scale(scale, scale), mu.ColorSpace.DeviceRGB, false);
    for (const [engine, width, height, buf, stride] of [
      [
        "pdfjs",
        ctx.canvas.width,
        ctx.canvas.height,
        ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height).data,
        4,
      ],
      ["mu", pix.getWidth(), pix.getHeight(), pix.getPixels(), 3],
    ]) {
      const gray = new Uint8ClampedArray(width * height);
      for (let j = 0; j < gray.length; j++) gray[j] = buf[stride * j];
      const rgba = new Uint8ClampedArray(width * height * 4);
      for (let j = 0; j < gray.length; j++) {
        rgba.fill(gray[j], 4 * j, 4 * j + 3);
        rgba[4 * j + 3] = 255;
      }
      const results = await readBarcodes(
        { width, height, data: rgba },
        { formats: ["EAN-13"], tryRotate: true, tryHarder: true },
      );
      let js = "-";
      try {
        js = new lib.EAN13Reader()
          .decode(
            new lib.BinaryBitmap(
              new lib.HybridBinarizer(
                new lib.RGBLuminanceSource(gray, width, height),
              ),
            ),
          )
          .getText();
      } catch (e) {
        if (!(e instanceof lib.NotFoundException)) throw e;
      }
      console.log(
        name,
        i + 1,
        engine,
        results.map((r) => r.text),
        js,
      );
    }
  }
  await task.destroy();
}
