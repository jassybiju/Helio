import type {
  IPDFGeneratorService,
  PdfDocumentRequest,
} from "#application/ports/services/IPDFGeneratorService.js";
import type { ITemplateRenderer } from "#application/ports/services/ITemplateRenderer.js";
import { requireFeature } from "#config/features.config.js";
import { Readable } from "stream";
import { ReadableStream } from "stream/web";
export class GotenbergPdfGenerator implements IPDFGeneratorService {
  constructor(
    private readonly _gotenbergUrl: string,
    private readonly _templateRenderer: ITemplateRenderer
  ) {}

  async generate({ type, view }: PdfDocumentRequest): Promise<Readable> {
    requireFeature("PDF_ENABLED", "PDF generation");
    const html = await this._templateRenderer.render(type, view);

    const form = new FormData();
    form.append("outputFilename", "ABC");

    form.append("files", new Blob([html], { type: "text/html" }), "index.html");

    const response = await fetch(
      `${this._gotenbergUrl.replace(/\/+$/, "")}/forms/chromium/convert/html`,
      { method: "POST", body: form }
    );

    if (!response.ok) {
      throw new Error(
        "Failed to generate PDF. Gotenberg responded with " + response.status
      );
    }

    if (!response.body) {
      throw new Error("Gotenberg returned an empty response");
    }

    return Readable.fromWeb(response.body as ReadableStream);
  }
}
