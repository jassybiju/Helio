import DoctorVerifyOTP from "@/src/features/doctor/auth/components/DoctorVerifyOTP";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getRoleBasePath } from "@/src/utils/subdomain";

type Props = {
  searchParams: Promise<{ [key: string]: string }>;
};

const DoctorVerifyOTPPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const id = params.otpId;
  const expires = params.expires;

  if (!id) {
    const host = (await headers()).get("host") ?? "";
    redirect(`${getRoleBasePath(host, "doctor")}/register`);
  }
  return <DoctorVerifyOTP id={id} expires={expires as string} />;
};

export default DoctorVerifyOTPPage;
