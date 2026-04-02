import { useAuth } from "@/features/auth/hooks/useAuth";
// import { useAuth } from "@/features/auth/hooks";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useProfile = () => {
  // const auth = useAuth();
  
  const query = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await axios.get("https://be-school.kiraproject.id/auth/profile", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      // Backend mengirim { success: true, data: { ... } }
      return res.data.data; 
    },
    enabled: !!localStorage.getItem("token") // Pastikan query jalan jika token ada
  });
  
  const profileData = query.data;

  return {
    query,
    // Jika di HomePage pakai profile.user?.name, maka mappingnya begini:
    user: profileData, 
    sekolah: profileData?.sekolah,
    isLoading: query.isLoading
  };
};