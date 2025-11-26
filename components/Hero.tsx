
import React, { useRef, useState } from 'react';
import { ArrowRight, PlayCircle, Activity, BarChart2, PieChart, Layers } from 'lucide-react';

interface HeroProps {
  onRegisterClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onRegisterClick }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-light"
    >
      {/* Interactive Background Gradient */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(37, 99, 235, 0.1), transparent 40%)`
        }}
      />
      
      {/* Decorative Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left relative z-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm mb-6 animate-fade-in-up hover:scale-105 transition-transform cursor-pointer">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-orange"></span>
            </span>
            <span className="text-sm font-semibold text-gray-600">
              Khóa học mới: Kling AI 1.0
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold text-brand-dark leading-tight mb-6 tracking-tight">
            Làm chủ <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-orange relative">
              Tương Lai AI
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-blue opacity-30" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00024 6.99999C33.5181 2.99999 90.0002 -1.00001 198.001 4.49999" stroke="currentColor" strokeWidth="3"/></svg>
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Học cách xây dựng ứng dụng với <strong>Google Gemini Nano</strong> và sáng tạo nội dung đỉnh cao cùng <strong>Kling AI</strong>. Nền tảng giáo dục thực chiến dành cho người tiên phong.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button 
              onClick={onRegisterClick}
              className="px-8 py-4 bg-brand-blue text-white font-bold rounded-2xl shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Đăng ký học ngay
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 bg-white text-gray-700 font-bold rounded-2xl border border-gray-200 hover:border-brand-blue hover:text-brand-blue hover:bg-blue-50 transition-all flex items-center gap-2 w-full sm:w-auto justify-center">
              <PlayCircle size={20} />
              Khám phá thêm
            </button>
          </div>

          <div className="mt-10 flex items-center gap-4 justify-center lg:justify-start text-sm text-gray-500 font-medium">
            <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <img key={i} src={`https://picsum.photos/100/100?random=${i + 10}`} className="w-10 h-10 rounded-full border-2 border-white" alt="Student" />
               ))}
            </div>
            <p className="flex items-center gap-1">
              <span className="text-brand-orange font-bold">4.9/5</span> từ 1,000+ học viên
            </p>
          </div>
        </div>

        {/* Right Content - Visual - Dark Blue Dashboard Branding */}
        <div className="relative group perspective-1000">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-[2rem] blur opacity-40 group-hover:opacity-60 transition duration-1000"></div>
            
            {/* Main Card (Dark Blue Theme) */}
            <div className="relative bg-[#2563EB] rounded-[2rem] p-8 shadow-2xl transform transition-transform duration-500 hover:rotate-1 hover:scale-[1.02] text-white overflow-hidden">
                {/* Abstract Circles Background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-orange opacity-20 rounded-full -ml-10 -mb-10 blur-2xl"></div>

                {/* Header */}
                <div className="flex items-center justify-between mb-8 relative z-10">
                    <div>
                        <h3 className="text-2xl font-bold">Tiến độ học tập</h3>
                        <p className="text-blue-200 text-sm">Cập nhật realtime</p>
                    </div>
                    <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md border border-white/20">
                        <Activity size={24} className="text-white" />
                    </div>
                </div>
                
                {/* Circular Chart & Stats */}
                <div className="flex items-center justify-between mb-8 relative z-10">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-blue-800" />
                            <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="351.86" strokeDashoffset="50" className="text-brand-orange" strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold">86%</span>
                        </div>
                    </div>
                    <div className="flex-1 ml-6 space-y-4">
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10 flex items-center gap-3">
                             <div className="w-2 h-2 rounded-full bg-brand-orange"></div>
                             <div>
                                 <p className="text-xs text-blue-200">Gemini Nano</p>
                                 <p className="font-bold">Hoàn thành</p>
                             </div>
                         </div>
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10 flex items-center gap-3">
                             <div className="w-2 h-2 rounded-full bg-blue-300"></div>
                             <div>
                                 <p className="text-xs text-blue-200">Kling Video</p>
                                 <p className="font-bold">Đang học</p>
                             </div>
                         </div>
                    </div>
                </div>

                {/* Bottom Stats */}
                <div className="grid grid-cols-3 gap-4 relative z-10">
                    <div className="text-center bg-blue-700/50 p-3 rounded-2xl border border-white/5">
                        <BarChart2 size={20} className="mx-auto mb-2 text-blue-200" />
                        <span className="text-lg font-bold">12h</span>
                        <p className="text-[10px] text-blue-200 uppercase">Giờ học</p>
                    </div>
                    <div className="text-center bg-blue-700/50 p-3 rounded-2xl border border-white/5">
                        <PieChart size={20} className="mx-auto mb-2 text-blue-200" />
                        <span className="text-lg font-bold">15</span>
                        <p className="text-[10px] text-blue-200 uppercase">Bài tập</p>
                    </div>
                    <div className="text-center bg-brand-orange p-3 rounded-2xl shadow-lg transform scale-105">
                        <Layers size={20} className="mx-auto mb-2 text-white" />
                        <span className="text-lg font-bold">A+</span>
                        <p className="text-[10px] text-white uppercase">Xếp hạng</p>
                    </div>
                </div>
            </div>

            {/* Floating Element - White Card */}
            <div className="absolute -left-6 bottom-12 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-float">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <div>
                    <p className="text-xs text-gray-500 font-bold">CHỨNG CHỈ MỚI</p>
                    <p className="text-sm font-bold text-gray-800">Prompt Master</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
