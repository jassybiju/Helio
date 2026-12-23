"use client";
import { useRoleRouter as useRouter } from "@/src/layout/RoleNavigation";
import React, { useEffect } from "react";

import { getSubdomain } from "../utils/getSubdomain";
import { redirectToRole } from "../utils/redirectToRole";
import { getExpectedSubdomain } from "../utils/getExpectedSubdomain";
import { useAuth } from "../features/auth/hooks/useAuth";

type PropType = {
  children: React.ReactNode;
};

const GuestLayout = ({ children }: PropType) => {
  const { user, isLoading, isError } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (isLoading) return;
    if (isError || !user) {
      return;
    }

    const currentSubdomaian = getSubdomain();
    const expectedSubdomain = getExpectedSubdomain(user.role);
    if (currentSubdomaian !== expectedSubdomain) {
      redirectToRole(user.role, "/");
    } else {
      router.replace("/");
    }
  }, [user, isLoading, isError, router]);

  if (isLoading) {
    return "is Loading.....";
  }

  // if(isError){
  //   return 'hi'
  // }

  if (user) {
    return null;
  }

  return <>{children}</>;
};

export default GuestLayout;
