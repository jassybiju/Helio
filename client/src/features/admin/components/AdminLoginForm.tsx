"use client";
import React from "react";
import { authService } from "../services/auth.service";
import LoginForm from "../../auth/components/LoginForm";

const AdminLoginForm = () => {
  const handleLogin = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    await authService.login({ email, password });
  };
  return <LoginForm login={handleLogin} />;
};

export default AdminLoginForm;
