// import { authService } from '@/core/services';
// import { useSchool } from '@/features/schools';
// import axios from 'axios';
// import {
//   Calendar,
//   ChevronLeft,
//   ChevronRight,
//   Cloud,
//   CloudFog,
//   CloudLightning,
//   CloudRain,
//   CloudSun,
//   Image,
//   LogOutIcon,
//   MapPin,
//   Scan,
//   Sun
// } from "lucide-react";
// import { QRCodeSVG } from 'qrcode.react';
// import { useCallback, useEffect, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import YouTube from 'react-youtube';
// import { io } from "socket.io-client";

// const BASE_URL_SCHOOL = 'https://be-school.kiraproject.id';


//  const QRSection = ({ SCHOOL_ID, schoolLogo, position, dataStudent }: any) => {
//     // const STATIC_QR_VALUE = SCHOOL_ID ? `SCHOOL_QR_${SCHOOL_ID}` : "";
//     const STATIC_QR_VALUE = SCHOOL_ID 
//     ? `SCHOOL_QR_${SCHOOL_ID}_${position.toUpperCase()}`
//     : "";
//     const student = dataStudent[position];

//     return (
//       <div className='w-full h-full flex flex-col justify-between items-center'>
//         <div className='w-full h-full text-center space-y-[5vh]'>
//           <h2 className="text-[clamp(16px,1.6vw,26px)] flex items-center gap-4 mx-auto w-full text-center justify-center font-black my-[1vh]">
//             <Scan /> QR ABSENSI {position === 'left' ? '1' : '2'}
//           </h2>

//           {/* <div className="bg-white w-[85%] max-w-[400px] aspect-square p-[12px] rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.4)]"> */}
//           <div className="relative bg-white w-[94%] mx-auto aspect-square p-[12px] rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.4)] overflow-hidden">
            
//             {SCHOOL_ID ? (
//               <QRCodeSVG
//                 value={STATIC_QR_VALUE}
//                 style={{ width: "100%", height: "100%" }}
//                 level="H"
//                 includeMargin
//                 imageSettings={{
//                   src: schoolLogo,
//                   height: 26,
//                   width: 26,
//                   excavate: true,
//                 }}
//               />
//             ) : (
//               <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
//             )}
//           </div>
//         </div>

//         {student ? (
//           <div className="z-20 w-[94%]
//             bg-slate-900/95 backdrop-blur-xl
//             px-6 py-4 rounded-2xl shadow-xl
//             animate-in fade-in zoom-in duration-300">

//             <div className="flex items-center text-left">

//               {/* FOTO */}
//               <img
//                 src={student.photo || "/defaultProfile.png"}
//                 className="w-20 h-20 rounded-xl object-cover border-[3px] border-white mb-2"
//               />

//               <div className='gap-4 ml-4'>
//                   {/* INFO */}
//                   <h3 className="text-lg font-bold text-white">
//                     {student.name}
//                   </h3>

//                   <div className='w-max flex items-center gap-3'>
//                     <p className="text-md text-slate-300">
//                       {student.class}
//                     </p>

//                     <p className="text-md text-green-400">
//                       ✔ Hadir - {student.time}
//                     </p>
//                   </div>
//               </div>

//             </div>
//           </div>
//         ): (
//           <div className="z-20 w-[94%]
//             bg-slate-900/95 backdrop-blur-xl
//             px-6 py-4 rounded-2xl shadow-xl
//             animate-in fade-in zoom-in duration-300">

//             <div className="flex items-center text-left">

//               {/* FOTO */}
//               <div
//                 // src={dummyStudent.photo || "/defaultProfile.png"}
//                 className="w-20 h-20 rounded-xl flex justify-center items-center object-cover border-[3px] border-slate-100/30 mb-2"
//               >
//                 <Image className='text-slate-100/30' size={36} />
//               </div>

//               <div className='gap-4 ml-4'>
//                   {/* INFO */}
//                   <h3 className="text-lg font-bold text-slate-100/60">
//                     - - - - - - - - - - -
//                   </h3>

//                   <div className='w-max flex items-center gap-3'>
//                     <p className="text-md text-slate-100/60">
//                       - - - - - - 
//                     </p>

//                     <p className="text-md text-green-400/60">
//                       00:00:00
//                     </p>
//                   </div>
//               </div>

//             </div>
//           </div>
//         )}

//       </div>
//     );
//   };

// const TVLayer = () => {
//   const [videoList, setVideoList] = useState<string[]>([]);
//   const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
//   const [currentTime, setCurrentTime] = useState(new Date());
//   const [weather, setWeather] = useState({ temp: 30, iconCode: 0 });
//   const [schoolLogo, setSchoolLogo] = useState<string>('/logo-sekolah.png');
//   const [schoolProfile, setSchoolProfile] = useState<any>(null);
//   const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
//   const [lastStudent, setLastStudent] = useState({
//     left: null,
//     right: null
//   });

//   const schoolQuery = useSchool();
//   const SCHOOL_ID = schoolQuery?.data?.[0]?.id;

//   const navigate = useNavigate();
//   const hasFetched = useRef(false);

//   // const STATIC_QR_VALUE = SCHOOL_ID ? `SCHOOL_QR_${SCHOOL_ID}` : "";

//   // ⏰ CLOCK
//   useEffect(() => {
//     const timer = setInterval(() => setCurrentTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   // 🌤️ WEATHER ICON
//   const getWeatherIcon = (code: number) => {
//     if (code === 0) return <Sun className="text-yellow-400" size={28} />;
//     if (code <= 3) return <CloudSun className="text-yellow-300" size={28} />;
//     if (code <= 48) return <CloudFog className="text-gray-300" size={28} />;
//     if (code <= 67) return <CloudRain className="text-blue-300" size={28} />;
//     if (code >= 95) return <CloudLightning className="text-yellow-500" size={28} />;
//     return <Cloud size={28} />;
//   };

//   // 📡 FETCH DATA
//   const fetchData = useCallback(async () => {
//     if (!SCHOOL_ID || hasFetched.current) return;
//     hasFetched.current = true;

//     try {
//       const res = await axios.get(`${BASE_URL_SCHOOL}/profileSekolah`, {
//         params: { schoolId: SCHOOL_ID },
//       });

//       if (res.data.success) {
//         setSchoolProfile(res.data.data);
//         if (res.data.data.logoUrl) setSchoolLogo(res.data.data.logoUrl);
//       }

//       const setting = await axios.get(
//         `https://be-perpus.kiraproject.id/setting?schoolId=${SCHOOL_ID}`
//       );

//       const getYoutubeId = (url: string) => {
//         const regExp =
//           /^.*(youtu.be\/|v\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
//         const match = url.match(regExp);
//         return match && match[2].length === 11 ? match[2] : null;
//       };

//       const ids = [
//         setting.data.data.urlYoutube1,
//         setting.data.data.urlYoutube2,
//         setting.data.data.urlYoutube3,
//       ]
//         .map(getYoutubeId)
//         .filter((id): id is string => id !== null);

//       setVideoList(ids);

//       const resWeather = await axios.get('https://api.open-meteo.com/v1/forecast', {
//         params: {
//           latitude: -6.2,
//           longitude: 106.8,
//           current: 'temperature_2m,weather_code',
//         },
//       });

//       setWeather({
//         temp: Math.round(resWeather.data.current.temperature_2m),
//         iconCode: resWeather.data.current.weather_code,
//       });

//     } catch (err) {
//       console.error(err);
//     }
//   }, [SCHOOL_ID]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   useEffect(() => {
//     if (!SCHOOL_ID) return;

//     const socket = io("https://be-school.kiraproject.id", {
//       reconnectionAttempts: 5,
//       reconnectionDelay: 2000,
//     });

//     socket.emit("join-school", SCHOOL_ID);

//     socket.on("attendance:new", (data) => {
//       setLastStudent(prev => ({
//         ...prev,
//         [data.qrPosition]: data.student
//       }));

//       setTimeout(() => {
//         setLastStudent(prev => ({
//           ...prev,
//           [data.qrPosition]: null
//         }));
//       }, 3000);
//     });

//     return () => socket.disconnect();
//   }, [SCHOOL_ID]);

//   const confirmLogout = () => {
//     localStorage.clear();
//     authService.logout?.();
//     navigate('/auth/login', { replace: true });
//   };

//   return (
//     <div className="relative w-screen h-screen bg-slate-900 text-white flex flex-col overflow-hidden">

        
//      {/* Layer Partikel Bergerak */}
//       <div className="absolute inset-0 z-0 pointer-events-none">
        
//         {/* CSS Animation Inline (Trik agar tidak perlu config file) */}
//         <style>{`
//           @keyframes move-blob {
//             0%   { transform: translate(0, 0) scale(1); }
//             33%  { transform: translate(0px, 200px) scale(1.3); }
//             66%  { transform: translate(-100px, 120px) scale(0.8); }
//             100% { transform: translate(0, -120px) scale(1); }
//           }
//           .animate-custom-blob {
//             animation: move-blob 3s infinite ease;
//           }
//         `}</style>

//         {/* Partikel 1: Biru/Ungu Atas */}
//         <div 
//           className="absolute top-0 -left-20 w-[500px] h-[500px] bg-blue-500 rounded-full mix-blend-screen filter blur-[100px] animate-custom-blob"
//         ></div>
        
//         {/* Partikel 2: Pink Tengah Kanan */}
//         <div 
//           className="absolute top-4 -right-10 w-[450px] h-[450px] bg-blue-400 rounded-full mix-blend-screen filter blur-[100px] animate-custom-blob"
//           style={{ animationDelay: '3s', animationDuration: '15s' }}
//         ></div>
        
//         {/* Partikel 3: Pink/Fuchsia Bawah Kiri */}
//         <div 
//           className="absolute -bottom-32 left-0 w-[600px] h-[600px] bg-blue-400 rounded-full mix-blend-screen filter blur-[120px] animate-custom-blob"
//           style={{ animationDelay: '6s', animationDuration: '18s' }}
//         ></div>

//       </div>

//       {/* HEADER */}
//       <div className="flex z-[9999] justify-between items-center px-[2vw] py-[1.5vh] bg-slate-800/80 backdrop-blur-md border-b border-white/10">

//         {/* LEFT */}
//         <div>
//           <h1 className="text-[clamp(18px,2vw,34px)] font-black">
//             {schoolProfile?.schoolName || 'Sekolah'}
//           </h1>
//           <p className="flex items-center gap-2 text-[clamp(10px,1vw,16px)] text-slate-300">
//             <MapPin size={14} /> {schoolProfile?.address}
//           </p>
//         </div>

//         {/* RIGHT */}
//         <div className="flex items-center gap-6">

//           {/* WEATHER */}
//           <div className="flex items-center gap-3 bg-slate-700/60 px-4 py-1.5 rounded-xl">
//             {getWeatherIcon(weather.iconCode)}
//             <span className="text-[clamp(26px,1.5vw,40px)] font-bold">
//               {weather.temp}°C
//             </span>
//           </div>

//           {/* CLOCK */}
//           <div className="text-right flex items-center gap-4">
//             <div className="text-[clamp(26px,1.5vw,40px)] font-black bg-slate-700/60 px-4 py-1.5 rounded-xl">
//               {currentTime.toLocaleTimeString('id-ID')}
//             </div>
//             <div className="flex items-center relative top-[2px] gap-2 justify-end text-[clamp(10px,1vw,14px)] text-slate-300">
//               <Calendar size={14} />
//               {currentTime.toLocaleDateString('id-ID')}
//             </div>
//           </div>

//           <button
//             onClick={() => setIsLogoutModalOpen(true)}
//             className="relative bg-red-600 flex items-center justify-center h-[50px] w-[50px] hover:brightness-90 active:scale-[0.97] p-[11px] rounded-xl shadow-lg"
//           >
//             <LogOutIcon className='w-full h-full' />
//           </button>
//         </div>
//       </div>

//       {/* MAIN */}
//       <div className="flex flex-1 z-[9999] gap-[1vw] pt-[1.5vh]">

//         {/* LEFT QR */}
//         <div className="w-[30%] bg-slate-800/60 flex flex-col items-center justify-center px-[2vw] py-[3vh] shadow-xl">
//           <QRSection position="left" dataStudent={lastStudent} SCHOOL_ID={SCHOOL_ID} schoolLogo={schoolLogo} />
//         </div>

//         {/* CENTER YOUTUBE */}
//         <div className="w-[40%] bg-white overflow-hidden shadow-xl">
//           {videoList.length > 0 ? (
//             <YoutubeRotator
//               videoIds={videoList}
//               currentIndex={currentVideoIndex}
//               setIndex={setCurrentVideoIndex}
//             />
//           ) : (
//             <div className="h-full w-full flex items-center justify-center">
//               <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
//             </div>
//           )}
//         </div>

//         {/* RIGHT QR */}
//         <div className="w-[30%] bg-slate-800/60 flex flex-col items-center justify-center px-[2vw] py-[3vh] shadow-xl">
//           <QRSection position="right" dataStudent={lastStudent} SCHOOL_ID={SCHOOL_ID} schoolLogo={schoolLogo} />
//         </div>

//       </div>

//       {/* FOOTER */}
//       {/* <div className="text-center py-[1.2vh] bg-slate-800/80 text-[clamp(12px,1.2vw,20px)] text-white border-t border-white/10">
//         📲 Scan QR untuk absensi kehadiran sekolah
//       </div> */}

//       {/* MODAL */}
//       {isLogoutModalOpen && (
//         <div className="fixed inset-0 z-[9999] flex items-center justify-center">

//           {/* BACKDROP */}
//           <div 
//             onClick={() => setIsLogoutModalOpen(false)}
//             className="absolute inset-0 bg-slate-950/70 backdrop-blur-xl"
//           />

//           {/* MODAL */}
//           <div className="relative w-[90%] max-w-xl rounded-3xl overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.8)] border border-white/10 animate-in zoom-in-95 duration-200">

//             {/* TOP GRADIENT LINE */}
//             <div className="h-[4px] w-full bg-gradient-to-r from-blue-500 via-purple-500 to-rose-500" />

//             <div className="bg-slate-900/95 backdrop-blur-xl px-10 py-10 text-center">

//               {/* ICON */}
//               <div className="relative mx-auto w-24 h-24 mb-6">
//                 <div className="absolute inset-0 bg-rose-500/20 blur-2xl rounded-full animate-pulse" />
//                 <div className="relative w-full h-full bg-rose-600/10 border border-rose-500/30 rounded-full flex items-center justify-center">
//                   <LogOutIcon size={48} className="text-rose-500" />
//                 </div>
//               </div>

//               {/* TITLE */}
//               <h2 className="text-[clamp(20px,2vw,28px)] font-black text-white tracking-tight">
//                 Keluar dari Sistem?
//               </h2>

//               {/* DESC */}
//               <p className="text-slate-400 text-[clamp(12px,1vw,15px)] mt-3 mb-8 leading-relaxed max-w-md mx-auto">
//                 Sesi TV akan dihentikan dan Anda perlu login kembali untuk mengakses layanan ini.
//               </p>

//               {/* BUTTON */}
//               <div className="grid grid-cols-2 gap-4">

//                 <button
//                   onClick={() => setIsLogoutModalOpen(false)}
//                   className="
//                     py-4 rounded-2xl font-bold text-sm
//                     bg-slate-800 hover:bg-slate-700
//                     text-white transition-all
//                     active:scale-95
//                   "
//                 >
//                   Batal
//                 </button>

//                 <button
//                   onClick={confirmLogout}
//                   className="
//                     py-4 rounded-2xl font-bold text-sm
//                     bg-rose-600 hover:bg-rose-500
//                     text-white shadow-lg shadow-rose-600/30
//                     transition-all active:scale-95
//                   "
//                 >
//                   Ya, Keluar
//                 </button>

//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// };

// const YoutubeRotator = ({
//   videoIds,
//   currentIndex,
//   setIndex,
// }: {
//   videoIds: string[];
//   currentIndex: number;
//   setIndex: (index: number) => void;
// }) => {

//   const onEnd = () => {
//     if (videoIds.length === 1) {
//       setIndex(0);
//     } else {
//       setIndex((prev: any) => (prev + 1) % videoIds.length);
//     }
//   };

//   const onReady = (event: any) => {
//     event.target.mute();
//     event.target.playVideo();
//   };

//   const onError = () => {
//     onEnd();
//   };

//   return (
//     <div className="relative inset-0 bg-white w-full h-full">

//       <YouTube
//         videoId={videoIds[currentIndex]}
//         opts={{
//           width: "100%",
//           height: "100%",
//           playerVars: {
//             autoplay: 1,
//             mute: 1,
//             controls: 0,
//             modestbranding: 1,
//             rel: 0,
//             showinfo: 0,
//             loop: videoIds.length === 1 ? 1 : 0,
//             playlist: videoIds.length === 1 ? videoIds[0] : undefined,
//           },
//         }}
//         onReady={onReady}
//         onEnd={onEnd}
//         onError={onError}
//         className="absolute inset-0"
//       />

//       {/* NAVIGATION */}
//       {videoIds.length > 1 && (
//         <>
//           {/* PREV */}
//           <button
//             onClick={() =>
//               setIndex((prev: any) =>
//                 prev === 0 ? videoIds.length - 1 : prev - 1
//               )
//             }
//             className="absolute left-4 top-1/2 -translate-y-1/2 z-30
//             bg-black/40 hover:bg-black/70 text-white p-4 rounded-full
//             backdrop-blur-md border border-white/20"
//           >
//             <ChevronLeft size={32} />
//           </button>

//           {/* NEXT */}
//           <button
//             onClick={() =>
//               setIndex((prev: any) => (prev + 1) % videoIds.length)
//             }
//             className="absolute right-4 top-1/2 -translate-y-1/2 z-30
//             bg-black/40 hover:bg-black/70 text-white p-4 rounded-full
//             backdrop-blur-md border border-white/20"
//           >
//             <ChevronRight size={32} />
//           </button>

//           {/* DOT INDICATOR */}
//           <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
//             {videoIds.map((_, idx) => (
//               <div
//                 key={idx}
//                 className={`w-3 h-3 rounded-full ${
//                   idx === currentIndex
//                     ? "bg-blue-500 scale-125"
//                     : "bg-white/40"
//                 }`}
//               />
//             ))}
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default TVLayer;



import { authService } from '@/core/services';
import { useSchool } from '@/features/schools';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Image,
  LogOutIcon,
  MapPin,
  Scan,
  Sun
} from "lucide-react";
import { QRCodeSVG } from 'qrcode.react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import YouTube from 'react-youtube';
import { io } from "socket.io-client";
import { useSchoolProfile, useWeather, useYoutubeSettings } from '../utils/useTVData';

// --- Sub-Component: QRSection ---
// const QRSection = ({ SCHOOL_ID, schoolLogo, position, dataStudent }: any) => {
//   const STATIC_QR_VALUE = SCHOOL_ID 
//     ? `SCHOOL_QR_${SCHOOL_ID}_${position.toUpperCase()}`
//     : "";
//   const student = dataStudent[position];

//   return (
//     <div className='w-full h-full flex flex-col justify-between items-center'>
//       <div className='w-full h-full text-center space-y-[5vh]'>
//         <h2 className="text-[clamp(16px,1.6vw,26px)] flex items-center gap-4 mx-auto w-full text-center justify-center font-black my-[1vh]">
//           <Scan /> QR ABSENSI {position === 'left' ? '1' : '2'}
//         </h2>

//         <div className="relative bg-white w-[94%] mx-auto aspect-square p-[12px] rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.4)] overflow-hidden">
//           {SCHOOL_ID ? (
//             <QRCodeSVG
//               value={STATIC_QR_VALUE}
//               style={{ width: "100%", height: "100%" }}
//               level="H"
//               includeMargin
//               imageSettings={{
//                 src: schoolLogo,
//                 height: 26,
//                 width: 26,
//                 excavate: true,
//               }}
//             />
//           ) : (
//             <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
//           )}
//         </div>
//       </div>

//       <div className="z-20 w-[94%] bg-slate-900/95 backdrop-blur-xl px-6 py-4 rounded-2xl shadow-xl animate-in fade-in zoom-in duration-300">
//         <div className="flex items-center text-left">
//           {student ? (
//             <>
//               <img src={student.photo || "/defaultProfile.png"} className="w-20 h-20 rounded-xl object-cover border-[3px] border-white mb-2" />
//               <div className='gap-4 ml-4'>
//                 <h3 className="text-lg font-bold text-white">{student.name}</h3>
//                 <div className='w-max flex items-center gap-3'>
//                   <p className="text-md text-slate-300">{student.class}</p>
//                   <p className="text-md text-green-400">✔ Hadir - {student.time}</p>
//                 </div>
//               </div>
//             </>
//           ) : (
//             <>
//               <div className="w-20 h-20 rounded-xl flex justify-center items-center object-cover border-[3px] border-slate-100/30 mb-2">
//                 <Image className='text-slate-100/30' size={36} />
//               </div>
//               <div className='gap-4 ml-4'>
//                 <h3 className="text-lg font-bold text-slate-100/60">- - - - - - - - - - -</h3>
//                 <div className='w-max flex items-center gap-3'>
//                   <p className="text-md text-slate-100/60">- - - - - -</p>
//                   <p className="text-md text-green-400/60">00:00:00</p>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

const QRSection = ({ SCHOOL_ID, schoolLogo, position, dataStudent }: any) => {
  const STATIC_QR_VALUE = SCHOOL_ID 
    ? `SCHOOL_QR_${SCHOOL_ID}_${position.toUpperCase()}`
    : "";

  const student = dataStudent[position]; 

  return (
    <div className='w-full h-full flex flex-col justify-center items-center'>
      <div className='w-full text-center'>
        <h2 className="text-[clamp(14px,1.2vw,20px)] flex items-center gap-3 mx-auto w-full text-center justify-center font-bold mb-[2vh] text-slate-300 uppercase tracking-widest">
          <Scan size={20} className="text-blue-400" /> QR ABSENSI {position === 'left' ? '1' : '2'}
        </h2>

        {/* BOX UTAMA */}
        <div className="relative w-[85%] mx-auto aspect-square rounded-[1.5rem] overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-[4px] border-slate-800">
          
          {/* LAYER 1: QR CODE */}
          <div className="p-8 w-full h-full flex items-center justify-center">
            <QRCodeSVG
              value={STATIC_QR_VALUE || "DUMMY"}
              style={{ width: "100%", height: "100%" }}
              level="H"
              includeMargin
              imageSettings={{
                src: schoolLogo,
                height: 30,
                width: 30,
                excavate: true,
              }}
            />
          </div>

          {/* LAYER 2: OVERLAY PROFIL (UKURAN LEBIH COMPACT) */}
          {student && (
            <div className="absolute inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-center p-4 animate-in fade-in zoom-in duration-300">
              
              {/* Efek Glow Halus */}
              <div className="absolute w-40 h-40 bg-blue-500/20 blur-[50px] rounded-full" />
              
              <div className="relative z-10 flex flex-col items-center w-full">

                <p className='text-slate-300 text-sm mb-2'>(Tunggu 5 detik)</p>
                {/* Nama - UKURAN LEBIH SLIM */}
                <h3 className="text-[clamp(18px,1.5vw,16px)] font-black text-white text-center leading-tight uppercase px-2">
                  {student.name}
                </h3>
                
                {/* Kelas */}
                <p className="text-cyan-400 font-bold text-[clamp(12px,1vw,14px)] tracking-[0.2em] mt-1 uppercase">
                  {student.class}
                </p>

                {/* Status & Jam */}
                <div className="mt-2 flex flex-col items-center w-[80%]">
                   <span className="text-green-400 font-bold text-[clamp(14px,1.2vw,10px)] tracking-tight">
                    BERHASIL ABSEN
                   </span>
                   {/* <span className="text-slate-300 font-mono text-sm mt-1">
                    {student.time} WIB
                   </span> */}
                </div>
              </div>

              {/* Progress Bar Durasi di bagian paling bawah */}
              <div className="absolute bottom-0 left-0 h-1.5 bg-blue-600/50 w-full overflow-hidden">
                 <div className="h-full bg-blue-500 animate-out slide-out-to-left duration-[3000ms] w-full" />
              </div>
            </div>
          )}
        </div>
        
        <p className="mt-6 text-slate-500 font-semibold text-xs tracking-[0.3em] uppercase">
          {student ? "Processing..." : "Ready to Scan"}
        </p>
      </div>
    </div>
  );
};

// --- Main Component: TVLayer ---
const TVLayer = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [lastStudent, setLastStudent] = useState({ left: null, right: null });

  // 1. Get School ID
  const schoolQuery = useSchool();
  const SCHOOL_ID = schoolQuery?.data?.[0]?.id;

  // 2. React Query Hooks
  const { data: profile } = useSchoolProfile(SCHOOL_ID);
  const { data: videoList = [] } = useYoutubeSettings(SCHOOL_ID);
  const { data: weather } = useWeather();

  // ⏰ Realtime Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 📡 Socket.io for Realtime Attendance
  useEffect(() => {
    if (!SCHOOL_ID) return;

    const socket = io("https://be-school.kiraproject.id", {
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    socket.emit("join-school", SCHOOL_ID);
    socket.on("attendance:new", (data) => {
      setLastStudent(prev => ({ ...prev, [data.qrPosition]: data.student }));
      setTimeout(() => {
        setLastStudent(prev => ({ ...prev, [data.qrPosition]: null }));
      }, 5000);
    });

    return () => { socket.disconnect(); };
  }, [SCHOOL_ID]);

  const getWeatherIcon = (code: number = 0) => {
    if (code === 0) return <Sun className="text-yellow-400" size={28} />;
    if (code <= 3) return <CloudSun className="text-yellow-300" size={28} />;
    if (code <= 48) return <CloudFog className="text-gray-300" size={28} />;
    if (code <= 67) return <CloudRain className="text-blue-300" size={28} />;
    if (code >= 95) return <CloudLightning className="text-yellow-500" size={28} />;
    return <Cloud size={28} />;
  };

  const confirmLogout = () => {
    localStorage.clear();
    authService.logout?.();
    navigate('/auth/login', { replace: true });
  };

  return (
    <div className="relative w-screen h-screen bg-slate-900 text-white flex flex-col overflow-hidden">
      <style>{`
        @keyframes move-blob {
          0% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(0px, 200px) scale(1.3); }
          66% { transform: translate(-100px, 120px) scale(0.8); }
          100% { transform: translate(0, -120px) scale(1); }
        }
        .animate-custom-blob { animation: move-blob 15s infinite ease; }
      `}</style>

      {/* Background Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] animate-custom-blob" />
        <div className="absolute -bottom-32 left-0 w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px] animate-custom-blob" style={{ animationDelay: '6s' }} />
      </div>

      {/* HEADER */}
      <div className="flex z-[9999] justify-between items-center px-[2vw] py-[1.5vh] bg-slate-800/80 backdrop-blur-md border-b border-white/10">
        <div>
          <h1 className="text-[clamp(18px,2vw,34px)] font-black">{profile?.schoolName || 'Memuat Sekolah...'}</h1>
          <p className="flex items-center gap-2 text-[clamp(10px,1vw,16px)] text-slate-300">
            <MapPin size={14} /> {profile?.address}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 bg-slate-700/60 px-4 py-1.5 rounded-xl">
            {getWeatherIcon(weather?.iconCode)}
            <span className="text-[clamp(26px,1.5vw,40px)] font-bold">{weather?.temp || 0}°C</span>
          </div>

          <div className="text-right flex items-center gap-4">
            <div className="text-[clamp(26px,1.5vw,40px)] font-black bg-slate-700/60 px-4 py-1.5 rounded-xl">
              {currentTime.toLocaleTimeString('id-ID')}
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Calendar size={14} /> {currentTime.toLocaleDateString('id-ID')}
            </div>
          </div>

          <button onClick={() => setIsLogoutModalOpen(true)} className="bg-red-600 h-[50px] w-[50px] flex items-center justify-center rounded-xl shadow-lg">
            <LogOutIcon />
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-1 z-[10] gap-[1vw] pt-[1.5vh]">
        <div className="w-[30%] bg-slate-800/60 flex flex-col items-center justify-center px-[2vw] py-[3vh] shadow-xl">
          <QRSection position="left" dataStudent={lastStudent} SCHOOL_ID={SCHOOL_ID} schoolLogo={profile?.logoUrl || '/logo-sekolah.png'} />
        </div>

        <div className="w-[40%] bg-black overflow-hidden shadow-xl">
          {videoList.length > 0 ? (
            <YoutubeRotator videoIds={videoList} currentIndex={currentVideoIndex} setIndex={setCurrentVideoIndex} />
          ) : (
            <div className="h-full w-full flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        <div className="w-[30%] bg-slate-800/60 flex flex-col items-center justify-center px-[2vw] py-[3vh] shadow-xl">
          <QRSection position="right" dataStudent={lastStudent} SCHOOL_ID={SCHOOL_ID} schoolLogo={profile?.logoUrl || '/logo-sekolah.png'} />
        </div>
      </div>

      {/* Logout Modal - Tetap sama seperti kodemu */}
      {isLogoutModalOpen && (
         <div className="fixed inset-0 z-[9999] flex items-center justify-center">
            <div onClick={() => setIsLogoutModalOpen(false)} className="absolute inset-0 bg-slate-950/70 backdrop-blur-xl" />
            <div className="relative w-[90%] max-w-xl bg-slate-900 rounded-3xl overflow-hidden border border-white/10 p-10 text-center animate-in zoom-in-95 duration-200">
                <h2 className="text-2xl font-black mb-4">Keluar dari Sistem?</h2>
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => setIsLogoutModalOpen(false)} className="py-4 rounded-2xl bg-slate-800 font-bold">Batal</button>
                    <button onClick={confirmLogout} className="py-4 rounded-2xl bg-rose-600 font-bold">Ya, Keluar</button>
                </div>
            </div>
         </div>
      )}
    </div>
  );
};

// --- Sub-Component: YoutubeRotator ---
const YoutubeRotator = ({ videoIds, currentIndex, setIndex }: any) => {
  const onEnd = () => setIndex((prev: any) => (prev + 1) % videoIds.length);
  const onError = () => onEnd();

  return (
    <div className="relative w-full h-full">
      <YouTube
        videoId={videoIds[currentIndex]}
        opts={{
          width: "100%",
          height: "100%",
          playerVars: { autoplay: 1, mute: 1, controls: 0, rel: 0 },
        }}
        onReady={(e) => { e.target.mute(); e.target.playVideo(); }}
        onEnd={onEnd}
        onError={onError}
        className="absolute inset-0 h-full w-full"
      />
      
      {videoIds.length > 1 && (
        <>
          <button onClick={() => setIndex((prev: any) => prev === 0 ? videoIds.length - 1 : prev - 1)} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 p-4 rounded-full"><ChevronLeft size={32} /></button>
          <button onClick={() => setIndex((prev: any) => (prev + 1) % videoIds.length)} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 p-4 rounded-full"><ChevronRight size={32} /></button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
            {videoIds.map((_: any, idx: number) => (
              <div key={idx} className={`w-3 h-3 rounded-full ${idx === currentIndex ? "bg-blue-500" : "bg-white/40"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default TVLayer;