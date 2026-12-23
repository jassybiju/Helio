import { requireFeature } from "#config/features.config.js";
import type { IPDFGeneratorService } from "#application/ports/services/IPDFGeneratorService.js";
import { Readable } from "stream";
import { ReadableStream } from "stream/web";
export class GotenbergPdfGenerator implements IPDFGeneratorService {
  constructor(private readonly _gotenbergUrl: string | undefined) {}

  async generate(html: string): Promise<Readable> {
    requireFeature("PDF_ENABLED", "PDF generation");
    if (!this._gotenbergUrl)
      throw new Error("Set GOTENBERG_URL to enable PDF generation");

    const form = new FormData();
    form.append("outputFilename", "ABC");

    form.append("files", new Blob([html], { type: "text/html" }), "index.html");

    const response = await fetch(
      `${this._gotenbergUrl}/forms/chromium/convert/html`,
      { method: "POST", body: form }
    );

    if (!response.ok) {
      throw new Error(
        "Failed to generate PDF. Gotenberg responed with " + response.status
      );
    }

    if (!response.body) {
      throw new Error("Gotenberg returned an empty response");
    }

    return Readable.fromWeb(response.body as ReadableStream);
  }
}
