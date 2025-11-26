
import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, Eye, EyeOff, CheckCircle } from 'lucide-react';

interface LoginPageProps {
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onBack }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
        setIsLoading(false);
        // In a real app, this would redirect or update auth state
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-brand-light flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-blue/20 rounded-full blur-[100px] animate-blob" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-orange/20 rounded-full blur-[100px] animate-blob animation-delay-2000" />

      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 text-gray-600 hover:text-brand-blue font-medium transition-colors z-20 bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm"
      >
        <ArrowLeft size={20} />
        Quay lại trang chủ
      </button>

      {/* Main Container */}
      <div className="w-full max-w-5xl bg-white/80 backdrop-blur-xl border border-white/50 rounded-[2rem] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 relative z-10 min-h-[650px] animate-fade-in-up">
        
        {/* Left Side - Visual */}
        <div className="bg-brand-dark relative hidden md:flex flex-col justify-between p-12 text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/80 to-brand-dark z-0" />
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500 via-blue-600 to-transparent mix-blend-overlay" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-brand-orange rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                G
              </div>
              <span className="text-2xl font-bold">Genyu.IO</span>
            </div>
            <h2 className="text-4xl font-extrabold leading-tight mb-6">
              Tiếp tục hành trình <br/>
              <span className="text-brand-orange">Chinh phục AI</span>
            </h2>
            <p className="text-blue-100 text-lg leading-relaxed">
              Truy cập hệ thống bài giảng, tài liệu độc quyền và công cụ thực hành Google Gemini Nano & Kling AI mới nhất.
            </p>
          </div>

          <div className="relative z-10 space-y-4">
             <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/15 transition-colors cursor-default">
                <div className="p-2 bg-brand-orange rounded-lg shadow-lg shadow-orange-500/20">
                   <CheckCircle size={20} />
                </div>
                <div>
                   <p className="font-bold text-sm">Tiến độ được đồng bộ</p>
                   <p className="text-xs text-blue-200">Học trên mọi thiết bị</p>
                </div>
             </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center bg-white/60">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-3xl font-bold text-brand-dark mb-2">Đăng nhập</h1>
            <p className="text-gray-500">Chào mừng trở lại! Vui lòng nhập thông tin.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-blue transition-colors" size={20} />
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-semibold text-gray-700">Mật khẩu</label>
                 <a href="#" className="text-sm text-brand-blue font-semibold hover:underline">Quên mật khẩu?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-blue transition-colors" size={20} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-12 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue transition-all outline-none"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-brand-blue text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:translate-y-[-1px] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                  Đang xử lý...
                </>
              ) : (
                'Đăng nhập ngay'
              )}
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white/60 backdrop-blur-sm text-gray-500 rounded-full">Hoặc tiếp tục với</span>
              </div>
            </div>

            <button type="button" className="w-full py-3.5 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm hover:shadow-md">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.766 12.2764C23.766 11.4607 23.6999 10.6406 23.5588 9.83807H12.24V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.19C22.4608 19.0139 23.766 15.9274 23.766 12.2764Z" fill="#4285F4"/>
                <path d="M12.2401 24.0008C15.4766 24.0008 18.2059 22.9382 20.1945 21.1039L16.3276 18.1055C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.2401 24.0008Z" fill="#34A853"/>
                <path d="M5.50253 14.3003C5.00236 12.8099 5.00236 11.1961 5.50253 9.70575V6.61481H1.51649C-0.18551 10.0056 -0.18551 14.0004 1.51649 17.3912L5.50253 14.3003Z" fill="#FBBC05"/>
                <path d="M12.2401 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.1001 1.0855 15.2208 -0.034466 12.2401 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.61481L5.50264 9.70575C6.45064 6.86173 9.10947 4.74966 12.2401 4.74966Z" fill="#EA4335"/>
              </svg>
              Google
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Chưa có tài khoản? <a href="#" className="text-brand-orange font-bold hover:underline">Đăng ký miễn phí</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
