import { useRoleRouter as useRouter } from "@/src/layout/RoleNavigation";
import { useQueryClient } from "@tanstack/react-query";
import { authService } from "../service/auth.service";

export const useLogout = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const logout = async () => {
    try {
      await authService.logout();
      queryClient.setQueriesData({ queryKey: ["me"] }, null);
      queryClient.removeQueries({ queryKey: ["me"] });

      router.push("/login");
    } catch {
      alert("Failed to logout");
    }
  };

  return { logout };
};
