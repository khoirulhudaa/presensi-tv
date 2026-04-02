// import { VokadashHead } from "@/core/libs";
// import { Tv } from "lucide-react";
// import { PropsWithChildren } from "react";

// export interface AuthLayoutProps extends PropsWithChildren {
//   title?: string;
//   siteTitle?: string;
// }

// export const AuthLayout = ({ children, siteTitle }: AuthLayoutProps) => {
//   return (
//     <>
//       {siteTitle && (
//         <VokadashHead>
//           <title>{siteTitle}</title>
//         </VokadashHead>
//       )}
      
//       <div className="relative w-full min-h-screen flex justify-center items-center overflow-hidden bg-blue-200 font-sans">
        
//         {/* 1. Background Grid (Garis-garis silang) */}
//         <div 
//           className="absolute inset-0 z-0 opacity-[0.09]" 
//           style={{ 
//             backgroundImage: `linear-gradient(#000 2px, transparent 2px), linear-gradient(90deg, #000 2px, transparent 2px)`,
//             backgroundSize: '40px 40px' 
//           }} 
//         />

//         {/* 2. Floating Particles (Partikel Bergerak) */}
//         <div className="absolute inset-0 z-0 pointer-events-none">
//           {[
//             { top: '0%', left: '0%' },    // Top Left
//             { top: '0%', left: '100%' },  // Top Right
//             { top: '100%', left: '0%' },  // Bottom Left
//             { top: '100%', left: '100%' },// Bottom Right
//             { top: '50%', left: '50%' },  // Center
//           ].map((pos, i) => (
//             <div
//               key={i}
//               className="absolute rounded-full bg-white blur-[90px] animate-pulse"
//               style={{
//                 width: '300px',
//                 height: '300px',
//                 top: pos.top,
//                 left: pos.left,
//                 transform: 'translate(-50%, -50%)', // Agar titik tengah partikel pas di koordinat
//                 animation: `floating ${10 + i}s infinite ease-in-out alternate`,
//               }}
//             />
//           ))}
//         </div>

//         {/* 1. Grid Lines (Lebih Jelas) */}
//         <div 
//           className="absolute inset-0 z-0 opacity-15" 
//           style={{ 
//             backgroundImage: `linear-gradient(#475569 1.5px, transparent 1.5px), linear-gradient(90deg, #475569 1.5px, transparent 1.5px)`,
//             backgroundSize: '40px 40px' 
//           }} 
//         />

//         {/* 3. Decorative Blobs (Gradasi halus) */}
//         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400/20 blur-[120px] rounded-full animate-slow-spin" />
//         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-400/20 blur-[120px] rounded-full animate-slow-spin-reverse" />

//         {/* Main Content */}
//         <div className="relative z-20 w-full max-w-[1200px] grid md:grid-cols-2 gap-0 md:gap-8 p-4">
          
//           {/* Left Side: Branding */}
//           <div className="hidden md:flex flex-col justify-center p-4 text-slate-900">
//             <div className="bg-blue-600 w-14 h-14 rounded-2xl mb-8 flex items-center justify-center shadow-2xl shadow-blue-200">
//               <Tv className="text-white" />
//             </div>
//             <h2 className="text-6xl font-black uppercase tracking-tighter leading-[1.1] mb-6">
//                Presensi - TV <br/> 
//                <span className="text-blue-600 underline decoration underline-offset-8">Digital .</span>
//             </h2>
//             <p className="text-slate-900 text-lg font-medium leading-relaxed max-w-md">
//               Akses portal akademik terpadu dengan keamanan tingkat tinggi dan kemudahan login satu pintu.
//             </p>
//           </div>

//           {/* Right Side: Login Form */}
//           <div className="flex items-center justify-center">
//             <div className="bg-white backdrop-blur-3xl w-full max-w-full p-8 md:p-12 rounded-[1.8rem] shadow-[0_32px_80px_-16px_rgba(59,130,246,0.15)] border border-white/50">
//               {children}
//             </div>
//           </div>
          
//         </div>

//         {/* Tailwind Custom Animation (Inline Style) */}
//         <style>{`
//           @keyframes floating {
//             0% { transform: translate(0, 0) rotate(0deg); }
//             50% { transform: translate(20px, 40px) rotate(10deg); }
//             100% { transform: translate(-20px, 20px) rotate(-10deg); }
//           }
//           .animate-slow-spin {
//             animation: spin 20s linear infinite;
//           }
//           .animate-slow-spin-reverse {
//             animation: spin 25s linear infinite reverse;
//           }
//           @keyframes spin {
//             from { transform: rotate(0deg); }
//             to { transform: rotate(360deg); }
//           }
//         `}</style>
//       </div>
//     </>
//   );
// };

import { VokadashHead } from "@/core/libs";
import { Tv } from "lucide-react";
import { PropsWithChildren } from "react";

export interface AuthLayoutProps extends PropsWithChildren {
  title?: string;
  siteTitle?: string;
}

export const AuthLayout = ({ children, siteTitle }: AuthLayoutProps) => {
  return (
    <>
      {siteTitle && (
        <VokadashHead>
          <title>{siteTitle}</title>
        </VokadashHead>
      )}

      <div className="relative w-full min-h-screen flex justify-center items-center overflow-hidden bg-blue-200 font-sans">

        {/* GRID BACKGROUND HALUS */}
        <div
          className="absolute inset-0 z-0 opacity-[0.08]"
          style={{
            backgroundImage:
              `linear-gradient(#000 2px, transparent 2px), linear-gradient(90deg, #000 2px, transparent 2px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* PARTICLES */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[
            { top: '0%', left: '0%' },
            { top: '0%', left: '100%' },
            { top: '100%', left: '0%' },
            { top: '100%', left: '100%' },
            { top: '50%', left: '50%' },
          ].map((pos, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white blur-[120px] opacity-70"
              style={{
                width: 'clamp(200px, 20vw, 400px)',
                height: 'clamp(200px, 20vw, 400px)',
                top: pos.top,
                left: pos.left,
                transform: 'translate(-50%, -50%)',
                animation: `floating ${10 + i}s infinite ease-in-out alternate`,
              }}
            />
          ))}
        </div>

        {/* GRID LINES LEBIH JELAS */}
        <div
          className="absolute inset-0 z-0 opacity-15"
          style={{
            backgroundImage:
              `linear-gradient(#475569 1.5px, transparent 1.5px), linear-gradient(90deg, #475569 1.5px, transparent 1.5px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* BLOBS */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400/20 blur-[120px] rounded-full animate-slow-spin" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-400/20 blur-[120px] rounded-full animate-slow-spin-reverse" />

        {/* MAIN */}
        <div className="relative z-20 w-full max-w-[1800px] grid md:grid-cols-2 gap-[clamp(20px,4vw,80px)] px-[clamp(16px,3vw,60px)]">

          {/* LEFT (BRANDING) */}
          <div className="hidden md:flex flex-col justify-center text-slate-900">

            <div className="bg-blue-600 w-[clamp(48px,4vw,80px)] h-[clamp(48px,4vw,80px)] rounded-2xl mb-[clamp(16px,2vw,32px)] flex items-center justify-center shadow-2xl shadow-blue-200">
              <Tv className="text-white" size={28} />
            </div>

            <h2 className="text-[clamp(36px,5vw,96px)] font-black uppercase tracking-tight leading-[1.1] mb-[clamp(16px,2vw,32px)]">
              Presensi - TV <br />
              <span className="text-blue-600 underline decoration-4 underline-offset-8">
                Digital .
              </span>
            </h2>

            <p className="text-[clamp(14px,1.2vw,22px)] font-medium leading-relaxed max-w-[600px]">
              Akses portal akademik terpadu dengan keamanan tingkat tinggi dan kemudahan login satu pintu.
            </p>

          </div>

          {/* RIGHT (FORM) */}
          <div className="flex items-center justify-center">
            <div className="
              bg-white
              backdrop-blur-3xl
              w-full
              max-w-[700px]
              p-[clamp(20px,2.5vw,60px)]
              rounded-[clamp(20px,2vw,36px)]
              shadow-[0_32px_80px_-16px_rgba(59,130,246,0.25)]
              border border-white/50
            ">
              {children}
            </div>
          </div>

        </div>

        {/* ANIMATION */}
        <style>{`
          @keyframes floating {
            0% { transform: translate(0, 0) rotate(0deg); }
            50% { transform: translate(30px, 50px) rotate(10deg); }
            100% { transform: translate(-30px, 20px) rotate(-10deg); }
          }
          .animate-slow-spin {
            animation: spin 20s linear infinite;
          }
          .animate-slow-spin-reverse {
            animation: spin 25s linear infinite reverse;
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>

      </div>
    </>
  );
};