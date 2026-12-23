import { useRoleRouter as useRouter } from "@/src/layout/RoleNavigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { LoginFormData, loginSchema } from "../schema/auth.schema";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";

import { LoginFn } from "../types/auth.types";

export const useLogin = ({ login }: { login: LoginFn }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });
  const queryClient = useQueryClient();
  const router = useRouter();

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await login(data);
      reset();
      await queryClient.invalidateQueries({ queryKey: ["me"] });
      router.replace("/");
      return res;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError("root", {
          message: error.response?.data.message || "Something went wrong",
        });
      } else {
        setError("root", { message: "An Error occured. Please try again" });
      }
    }
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isSubmitting,
  };
};
