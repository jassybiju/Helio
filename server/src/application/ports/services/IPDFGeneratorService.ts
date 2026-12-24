import type { Readable } from "stream";
import type { PDF_TYPE } from "#shared/types/pdf.type.js";
import type { IPatientAppointmentPdfView } from "#application/use-cases/pdf/patientAppointment/IPatientAppointmentPdfView.js";
import type { IPatientInvoicePDFView } from "#application/use-cases/pdf/patientInvoice/IPatientInvoicePDFView.js";

export type PdfDocumentRequest =
  | { type: PDF_TYPE.PATIENT_APPOINTMENT; view: IPatientAppointmentPdfView }
  | { type: PDF_TYPE.PATIENT_INVOICE; view: IPatientInvoicePDFView };

export interface IPDFGeneratorService {
  generate(document: PdfDocumentRequest): Promise<Readable>;
}
