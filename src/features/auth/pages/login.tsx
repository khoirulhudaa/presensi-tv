import { Button, Input } from '@/core/libs';
import { InputSecure, useAlert } from '@/features/_global';
import { Loader2, Monitor } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { FormEventHandler, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { v4 as uuidv4 } from 'uuid';
import { useAuth } from '../hooks/useAuth';

const socket = io("https://be-school.kiraproject.id");

export const LoginPage = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const alert = useAlert();

  const [loginMethod, setLoginMethod] = useState<'manual' | 'qr'>('qr');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [sessionId] = useState(uuidv4());
  const [isQrAuthenticated, setIsQrAuthenticated] = useState(false);

  const [showSecretModal, setShowSecretModal] = useState(false);
  const [passcode, setPasscode] = useState('');

  useEffect(() => {
    if (loginMethod === 'qr') {
      socket.emit('join-login-room', sessionId);

      const handleLoginSuccess = (data: any) => {
        setIsQrAuthenticated(true);
        if (data.token) {
          localStorage.setItem('token', data.token);
          alert.success('Akses Diberikan!');
          setTimeout(() => navigate('/'), 1200);
        }
      };

      socket.on('login-success', handleLoginSuccess);
      return () => socket.off('login-success', handleLoginSuccess);
    }
  }, [loginMethod]);

  const handleManualSubmit: FormEventHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await auth.login({ email: identifier, password });
      localStorage.setItem('token', res.data.token);
      alert.success('Selamat Datang!');
      navigate('/');
    } catch {
      alert.error('Login gagal');
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between min-h-[70vh]">

      {/* SWITCH */}
      <div className="flex bg-slate-100 p-2 rounded-2xl border">
        {['manual','qr'].map((type) => (
          <button
            key={type}
            onClick={() => setLoginMethod(type as any)}
            className={`flex-1 py-[clamp(10px,1.2vw,18px)] text-[clamp(10px,1vw,14px)] font-black rounded-xl ${
              loginMethod === type ? 'bg-white text-blue-600' : 'text-slate-500'
            }`}
          >
            {type === 'manual' ? 'EMAIL' : 'QR SCAN'}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="flex-1 flex items-center justify-center">

        {loginMethod === 'manual' ? (
          <form onSubmit={handleManualSubmit} className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-5">
              
              {/* Group Input Email */}
              <div className="group space-y-2">
                <label className="text-[clamp(12px,0.9vw,14px)] font-bold text-slate-700 ml-1 transition-colors group-focus-within:text-blue-600">
                  ALAMAT EMAIL
                </label>
                <Input
                  placeholder="nama@sekolah.id"
                  className="h-[clamp(48px,5vh,64px)] px-5 rounded-2xl text-slate-900 border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all text-[clamp(14px,1vw,16px)]"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </div>

              {/* Group Input Password */}
              <div className="group space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[clamp(12px,0.9vw,14px)] font-bold text-slate-700 transition-colors group-focus-within:text-blue-600">
                    KATA SANDI
                  </label>
                  <button type="button" className="text-[clamp(11px,0.8vw,13px)] text-blue-600 font-semibold hover:underline">
                    Lupa Password?
                  </button>
                </div>
                <InputSecure
                  placeholder="••••••••"
                  className="h-[clamp(48px,5vh,64px)] px-5 rounded-2xl text-slate-900 border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all text-[clamp(14px,1vw,16px)]"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              className="w-full h-[clamp(50px,5vh,68px)] text-white rounded-2xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all active:scale-[0.98] text-[clamp(14px,1vw,16px)] font-bold tracking-wider"
            >
              {auth.isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                'MASUK KE AKUN'
              )}
            </Button>

            <p className="text-center text-slate-400 text-[clamp(12px,0.9vw,14px)]">
              Belum punya akun? <span className="text-blue-600 font-bold cursor-pointer hover:underline">Hubungi Admin</span>
            </p>
          </form>
        ) : (
          <div className="flex flex-col items-center gap-6">

            {/* QR */}
            <div className="bg-white p-[clamp(10px,1vw,20px)] rounded-2xl shadow-xl">
              <div className="w-[clamp(200px,25vw,420px)] aspect-square">
                <QRCodeCanvas
                  value={sessionId}
                  size={500}
                  style={{ width:'100%', height:'100%' }}
                  imageSettings={{
                    src: "/logo-icon.png",
                    height: 50,
                    width: 50,
                    excavate: true,
                  }}
                />
              </div>

              {isQrAuthenticated && (
                <div className="absolute inset-0 bg-white/90 flex items-center justify-center">
                  <Monitor size={50}/>
                </div>
              )}
            </div>

            <p className="text-[clamp(12px,1vw,16px)] text-slate-500">
              Scan QR untuk login
            </p>
          </div>
        )}
      </div>

      {/* MODAL */}
      {showSecretModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-[90%] max-w-md text-center">
            <input
              type="password"
              value={passcode}
              onChange={(e)=>setPasscode(e.target.value)}
              className="w-full h-12 border mb-4"
            />
            <button
              onClick={()=>setShowSecretModal(false)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};