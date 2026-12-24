import type {
  IPDFGeneratorService,
  PdfDocumentRequest,
} from "#application/ports/services/IPDFGeneratorService.js";
import type { IPatientAppointmentPdfView } from "#application/use-cases/pdf/patientAppointment/IPatientAppointmentPdfView.js";
import type { IPatientInvoicePDFView } from "#application/use-cases/pdf/patientInvoice/IPatientInvoicePDFView.js";
import { requireFeature } from "#config/features.config.js";
import { PDF_TYPE } from "#shared/types/pdf.type.js";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import PDFDocument from "pdfkit";

type Row = [label: string, value: string | number | null | undefined];

const require = createRequire(import.meta.url);

export class PdfKitGenerator implements IPDFGeneratorService {
  private readonly regular = readFileSync(require.resolve("dejavu-fonts-ttf/ttf/DejaVuSans.ttf"));
  private readonly bold = readFileSync(require.resolve("dejavu-fonts-ttf/ttf/DejaVuSans-Bold.ttf"));

  async generate(request: PdfDocumentRequest) {
    requireFeature("PDF_ENABLED", "PDF generation");
    const title = request.type === PDF_TYPE.PATIENT_INVOICE
      ? "Payment Receipt"
      : "Appointment Report";
    const doc = new PDFDocument({ size: "LETTER", margin: 42, info: { Title: title } });
    doc.registerFont("Regular", this.regular);
    doc.registerFont("Bold", this.bold);
    doc.font("Bold").fontSize(22).fillColor("#17324a").text(title);

    if (request.type === PDF_TYPE.PATIENT_INVOICE) {
      renderInvoice(doc, request.view);
    } else {
      renderAppointment(doc, request.view);
    }

    doc.end();
    return doc;
  }
}

function section(doc: PDFKit.PDFDocument, title: string, rows: Row[]): void {
  if (doc.y + 58 > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
  }

  doc.moveDown(0.65).font("Bold").fontSize(13).fillColor("#17324a").text(title);
  doc.moveDown(0.3).font("Regular").fontSize(10).fillColor("#183044");
  for (const [label, value] of rows) {
    doc.text(`${label}: ${value ?? "—"}`, { lineGap: 2, paragraphGap: 3 });
  }
}

function renderInvoice(doc: PDFKit.PDFDocument, view: IPatientInvoicePDFView): void {
  section(doc, "Consultation details", [
    ["Appointment ID", view.appointmentId],
    ["Appointment date", view.appointmentDate],
    ["Consultation type", view.consultationType],
    ["Patient", view.patientName],
    ["Doctor", view.doctorName],
    ["Specialization", view.specialization],
  ]);
  section(doc, "Payment information", [
    ["Amount paid", `$${view.amount}`],
    ["Payment status", view.status],
    ["Generated on", view.generatedAt],
  ]);
}

function renderAppointment(doc: PDFKit.PDFDocument, view: IPatientAppointmentPdfView): void {
  const { appointment, patient, doctor, consultation } = view;

  section(doc, "Appointment details", [
    ["Appointment ID", appointment.id],
    ["Date", appointment.date],
    ["Time", `${appointment.startTime} – ${appointment.endTime}`],
    ["Status", appointment.status],
    ["Consultation type", appointment.consultationType],
    ["Consultation fee", `₹ ${appointment.consultationFee}`],
    ["Platform fee", `₹ ${appointment.platformFee}`],
    ["Total amount", `₹ ${appointment.totalAmount}`],
    ["Payment status", appointment.paymentStatus],
  ]);
  section(doc, "Patient details", [
    ["Name", patient.name],
    ["Patient ID", patient.id],
    ["Age", patient.age],
    ["Gender", patient.gender],
  ]);
  section(doc, "Doctor details", [
    ["Name", doctor.name],
    ["Doctor ID", doctor.id],
    ["Specialty", doctor.specialty],
  ]);

  if (consultation) renderConsultation(doc, consultation);
}

function renderConsultation(
  doc: PDFKit.PDFDocument,
  consultation: NonNullable<IPatientAppointmentPdfView["consultation"]>
): void {
  const { vitals, prescriptions } = consultation;
  section(doc, "Consultation summary", [
    ["Started at", consultation.startedAt],
    ["Ended at", consultation.endedAt],
    ["Primary diagnosis", consultation.primaryDiagnosis],
    ["Clinical observation", consultation.clinicalObservation],
    ["General advice", consultation.generalAdvice],
    ["Quick note", consultation.quickNote],
    ["Medication period (days)", consultation.medicationPeriod],
  ]);

  if (vitals) {
    section(doc, "Vitals", [
      ["Height (cm)", vitals.height],
      ["Weight (kg)", vitals.weight],
      ["Temperature (°C)", vitals.temperature],
      ["Blood pressure", vitals.bloodPressure],
      ["Pulse rate (bpm)", vitals.pulseRate],
      ["SpO₂ (%)", vitals.spo2],
    ]);
  }

  for (const medication of prescriptions) {
    section(doc, "Prescription", [
      ["Medicine", medication.name],
      ["Food timing", medication.foodTiming],
      ["Schedule", medication.timings],
      ["Duration", medication.duration],
      ["Instructions", medication.instructions],
    ]);
  }
}
