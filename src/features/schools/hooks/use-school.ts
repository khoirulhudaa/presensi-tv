// import { useProfile } from "@/features/profile";
// import { useMemo } from "react";

// export const useSchool = () => {
//   // Ambil data dari useProfile yang sudah kita buat sebelumnya
//   const { user, query, isLoading: profileLoading } = useProfile();

//   console.log('user', user)

//   // Kita bungkus data sekolah dari profil ke dalam array []
//   // Karena HomePage lama mengharapkan output berupa array: const school = schools?.[0];
//   const data = useMemo(() => {
//     if (!user || !user.sekolah) return [];

//     console.log('user roe', user.role)
    
//     // Sesuaikan mapping agar nama field dari backend localhost pas dengan UI
//     return [{
//       id: user.schoolId || user.sekolah.id,
//       namaSekolah: user.nama || user.sekolah.namaSekolah,
//       npsn: user.sekolah.npsn,
//       adminName: user.username || user.name,
//       email: user.email,
//       address: user.sekolah.address,
//       nameProvince: user.sekolah.nameProvince || "DKI Jakarta", // dummy jika null
//       file: user.sekolah.file // Logo URL
//     }];
//   }, [user]);
  
//   console.log('data useSchool()', data)
//   return {
//     data,
//     isLoading: profileLoading,
//     error: query.error,
//     refetch: query.refetch
//   };
// };


// // Versi Card (biasanya digunakan di sidebar atau list)
// export const useSchoolForCard = () => {
//   return useSchool(); // Re-use logika yang sama
// };


import { useProfile } from "@/features/profile";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom"; // Tambahkan ini

export const useSchool = () => {
  const navigate = useNavigate(); // Inisialisasi navigate
  const { user, query, isLoading: profileLoading } = useProfile();

  // Efek Otomatis: Tendang ke login jika data tidak valid setelah loading selesai
  useEffect(() => {
    // Kita cek jika loading sudah selesai tapi user tidak ada
    if (!profileLoading && !user) {
      console.warn("[Auth] User tidak ditemukan, mengalihkan...");
      navigate("/auth/login", { replace: true });
    }
  }, [user, profileLoading, navigate]);

  const data = useMemo(() => {
    // Jika user kosong atau tidak punya properti sekolah, return array kosong
    if (!user || !user.sekolah) return [];

    return [{
      id: user.schoolId || user.sekolah.id,
      namaSekolah: user.nama || user.sekolah.namaSekolah,
      npsn: user.sekolah.npsn,
      adminName: user.username || user.name,
      email: user.email,
      address: user.sekolah.address,
      nameProvince: user.sekolah.nameProvince || "DKI Jakarta",
      file: user.sekolah.file 
    }];
  }, [user]);

  // Efek Kedua: Jika data hasil mapping ternyata kosong [] setelah loading
  useEffect(() => {
    if (!profileLoading && data.length === 0) {
       // Opsional: Jika kamu ingin mewajibkan data sekolah harus ada
       // navigate("/auth/login", { replace: true });
    }
  }, [data, profileLoading, navigate]);

  return {
    data,
    isLoading: profileLoading,
    error: query.error,
    refetch: query.refetch
  };
};

export const useSchoolForCard = () => {
  return useSchool();
};