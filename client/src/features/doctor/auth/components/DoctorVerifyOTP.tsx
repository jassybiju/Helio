"use client";

import { useRoleRouter as useRouter } from "@/src/layout/RoleNavigation";
import React from "react";
import { authService } from "../../services/auth.service";
import VerifyOTPForm from "@/src/features/auth/components/VerifyOTPForm";

const DoctorVerifyOTP = ({ id, expires }: { id: string; expires: string }) => {
  const router = useRouter();

  const handleVerifyOTP = async ({ id, otp }: { id: string; otp: string }) => {
    await authService.verify_otp({ id, otp });
    router.push("/");
  };

  const hadnleResendOTP = async ({ id }: { id: string }) => {
    const res = (await authService.resend_otp({ id })) as {
      data: { invalidAt: string };
    };
    router.replace(
      `/doctor/verify-otp?otpId=${id}&expires=${res.data.invalidAt}`,
    );
  };
  return (
    <VerifyOTPForm
      id={id}
      otp_invalid_at={expires}
      verifyOTP={handleVerifyOTP}
      resendOTP={hadnleResendOTP}
    />
  );
};

export default DoctorVerifyOTP;
