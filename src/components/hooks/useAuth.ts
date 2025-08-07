import { useAuth as useAuthContext } from "@/components/context/authContext";

export const useAuth = () => {
  return useAuthContext();
};
