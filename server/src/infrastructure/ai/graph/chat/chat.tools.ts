import { tool } from "@langchain/core/tools";
import { z } from "zod";

import {
  createBookAppointment,
  createGetAvailableDates,
  createGetAvailableSlots,
  createGetConsultationCost,
  createGetPlatformSpecialties,
  createGetWalletDetails,
  createSearchDoctorByName,
  createSearchDoctorsBySpecialty,
} from "#infrastructure/ai/tools/index.js";

import type { IAppointmentRepository } from "#application/ports/repositories/IAppointmentRepository.js";
import type { IDoctorRepository } from "#application/ports/repositories/IDoctorRepository.js";
import type { IDoctorShiftRepository } from "#application/ports/repositories/IDoctorShiftRepository.js";
import type { IDoctorBlockShiftRepository } from "#application/ports/repositories/IDoctorBlockShiftRepository.js";
import type { ISpecialityRepository } from "#application/ports/repositories/ISpeicaltyRepository.js";
import type { IWalletRepository } from "#application/ports/repositories/IWalletRepository.js";
import type { IWalletTransactionRepository } from "#application/ports/repositories/IWalletTransactionRepository.js";
import type { IIDGenerator } from "#application/ports/services/IIDGenerator.js";
import type { INotificationService } from "#application/ports/services/INotificationService.js";
import type { ISlotGenerator } from "#application/ports/services/ISlotGenerator.js";
import { CONSULTATION_TYPE } from "#domain/common/enums/doctorShift.enum.js";
import type { RunnableConfig } from "@langchain/core/runnables";

export function createBookingTools(
  doctorRepository: IDoctorRepository,
  shiftRepository: IDoctorShiftRepository,
  blockShiftRepository: IDoctorBlockShiftRepository,
  appointmentRepository: IAppointmentRepository,
  specialtyRepository: ISpecialityRepository,
  walletRepo: IWalletRepository,
  transactionRepo: IWalletTransactionRepository,
  idGenerator: IIDGenerator,
  notificationService: INotificationService,
  slotGenerator: ISlotGenerator
) {
  const searchDoctorByName = createSearchDoctorByName(doctorRepository);

  const searchDoctorsBySpecialty =
    createSearchDoctorsBySpecialty(doctorRepository);

  const getPlatformSpecialties =
    createGetPlatformSpecialties(specialtyRepository);

  const getAvailableDates = createGetAvailableDates(
    shiftRepository,
    blockShiftRepository,
    appointmentRepository,
    slotGenerator
  );

  const getAvailableSlots = createGetAvailableSlots(
    shiftRepository,
    blockShiftRepository,
    appointmentRepository,
    slotGenerator
  );

  const createAppointemnt = createBookAppointment(
    appointmentRepository,
    doctorRepository,
    shiftRepository,
    walletRepo,
    transactionRepo,
    idGenerator,
    notificationService
  );

  const getConsultationCost = createGetConsultationCost(doctorRepository);

  const getWalletDetails = createGetWalletDetails(walletRepo);

  const listSpecialtiesTool = tool(
    async () => {
      return JSON.stringify(await getPlatformSpecialties());
    },
    {
      name: "get_all_platform_specialties",
      description: "Get all medical specialties available on the platform.",
      schema: z.object({}),
    }
  );

  const searchDoctorByNameTool = tool(
    async ({ name }) => {
      return JSON.stringify(await searchDoctorByName(name));
    },
    {
      name: "search_doctor_by_name",
      description: "Search for doctors by full or partial name.",
      schema: z.object({
        name: z.string(),
      }),
    }
  );

  const searchDoctorsBySpecialtyTool = tool(
    async ({ specialty }) => {
      return JSON.stringify(await searchDoctorsBySpecialty(specialty));
    },
    {
      name: "search_doctors_by_specialty",
      description: "Search for doctors belonging to a medical specialty.",
      schema: z.object({
        specialty: z.string(),
      }),
    }
  );

  const getAvailableDatesTool = tool(
    async ({ doctorId }) => {
      return JSON.stringify(await getAvailableDates(doctorId));
    },
    {
      name: "get_doctor_available_dates",
      description:
        "Get dates on which the specified doctor has available appointments.",
      schema: z.object({
        doctorId: z.string(),
      }),
    }
  );

  const getAvailableSlotsTool = tool(
    async ({ doctorId, date }) => {
      console.log("CALLING TOOL GET AVAILABLE SLOT", {
        doctorId,
        date,
      });
      const res = JSON.stringify(await getAvailableSlots(doctorId, date));
      console.log("RESPONSE", res);
      return res;
    },
    {
      name: "get_doctor_available_slots",

      description:
        "Get all available appointment slots for a doctor on a specific date. " +
        "Returns the available time (ist) and consultation type for each slot.",

      schema: z.object({
        doctorId: z.string(),

        date: z.string().describe("Appointment date in YYYY-MM-DD format"),
      }),
    }
  );

  const createBookAppointmentTool = tool(
    async (params, config: RunnableConfig) => {
      const patientId = config.configurable?.patientId;

      if (typeof patientId !== "string" || !patientId) {
        return JSON.stringify({
          success: false,
          error: "Patient identity is missing.",
        });
      }
      try {
        const appointmentId = await createAppointemnt({
          ...params,
          patientId: patientId,
        });

        return JSON.stringify({
          success: true,
          appointmentId,
          message: "Appointment booked successfully.",
        });
      } catch (error) {
        if (error instanceof Error) {
          return JSON.stringify({
            success: false,
            error: error.message,
          });
        }

        return JSON.stringify({
          success: false,
          error: "Failed to book appointment.",
        });
      }
    },
    {
      name: "book_appointment",
      description:
        "Book the appointment for the authenticated patient. " +
        "Only call this after the patient explicitly confirms " +
        "the appointment and the required payment is available. " +
        "The booking operation performs final validation.",
      schema: z.object({
        doctorId: z.string().min(1).describe("The ID of the doctor."),

        dateTime: z
          .string()
          .describe(
            "Appointment start time as an ISO-8601 datetime string in UTC."
          ),

        consultationType: z
          .enum(CONSULTATION_TYPE)
          .describe("Type of consultation."),
      }),
    }
  );

  const createGetConsultationCostTool = tool(
    async (params) => {
      try {
        const cost = await getConsultationCost(params);

        return JSON.stringify({
          success: true,
          ...cost,
        });
      } catch (error) {
        return JSON.stringify({
          success: false,
          error:
            error instanceof Error
              ? error.message
              : "Unable to calculate consultation cost.",
        });
      }
    },
    {
      name: "get_consultation_cost",

      description:
        "Get the consultation fee, platform fee, and total cost " +
        "for a selected doctor and consultation type. " +
        "Use this after the patient has selected a doctor and " +
        "consultation type.",

      schema: z.object({
        doctorId: z.string().min(1).describe("The selected doctor's ID."),

        consultationType: z
          .enum(CONSULTATION_TYPE)
          .describe("The selected consultation type."),
      }),
    }
  );

  const createGetWalletDetailsTool = tool(
    async (_params, config) => {
      const patientId = config.configurable?.patientId;

      if (typeof patientId !== "string" || !patientId) {
        return JSON.stringify({
          success: false,
          error: "Patient identity is missing.",
        });
      }

      try {
        const wallet = await getWalletDetails(patientId);

        return JSON.stringify({
          success: true,
          balance: wallet.balance,
        });
      } catch (error) {
        return JSON.stringify({
          success: false,
          error:
            error instanceof Error
              ? error.message
              : "Unable to retrieve wallet details.",
        });
      }
    },
    {
      name: "get_wallet_details",

      description:
        "Get the authenticated patient's current wallet balance. " +
        "Use this when checking whether the patient can afford " +
        "the selected appointment.",

      schema: z.object({}),
    }
  );

  return [
    listSpecialtiesTool,
    searchDoctorByNameTool,
    searchDoctorsBySpecialtyTool,
    getAvailableDatesTool,
    getAvailableSlotsTool,
    createGetConsultationCostTool,
    createGetWalletDetailsTool,
    createBookAppointmentTool,
  ];
}
