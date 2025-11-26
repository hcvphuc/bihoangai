
import React, { useState } from 'react';
import { Linkedin, Twitter, Globe, Award } from 'lucide-react';

const Instructor: React.FC = () => {
  // Logic to handle image loading fallback
  // In a real scenario, the user would place 'instructor.png' in the public folder
  const [imgSrc, setImgSrc] = useState("./instructor.png");

  const handleImgError = () => {
    // Fallback to a placeholder that resembles the description: Asian male, headphones, modern look
    setImgSrc("https://scontent.fsgn2-6.fna.fbcdn.net/v/t39.30808-6/476225061_2977699942385895_910313134788358850_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeGzKBjRRFUdl2Nrzqa467kmo99pNx4aHLWj32k3HhoctYSxG0zHm25csDkkBfrGFeIUjJ1anufGiTNd4LmJHoMj&_nc_ohc=adZPXLm8p9gQ7kNvwGRlsbH&_nc_oc=AdmIW70oaikuVF9DcnGShL4dC396R4vmfZTPX3pgaIdPPbUfYyybV4x6dOiVJdqsiCY&_nc_zt=23&_nc_ht=scontent.fsgn2-6.fna&_nc_gid=RPh1js33j7w1TUxp3RRjfw&oh=00_Afhpkv53s1YT1zY5apca_B6jnD8oslh7RLbLlgBQraNeoA&oe=692CAB07");
  };

  return (
    <section id="instructor" className="py-24 bg-brand-dark text-white relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue opacity-10 blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-brand-orange opacity-10 blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Container */}
          <div className="relative w-full lg:w-1/2 max-w-md mx-auto lg:mx-0 group">
             <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange to-brand-blue rounded-[3rem] transform rotate-6 opacity-60 blur-sm group-hover:rotate-3 transition-transform duration-500"></div>
             
             <img 
              src={imgSrc}
              onError={handleImgError}
              alt="Giảng viên AI - Genyu Founder" 
              className="relative w-full rounded-[3rem] shadow-2xl border-4 border-white/10 z-10 object-cover aspect-[4/5] transform transition-transform duration-500 group-hover:scale-[1.02]"
             />
             
             <div className="absolute -bottom-6 -right-6 bg-white text-brand-dark p-6 rounded-2xl shadow-xl z-20 max-w-xs animate-bounce-slow">
                <div className="flex items-center gap-3 mb-2">
                  <Award className="text-brand-orange" size={24} />
                  <span className="font-bold text-lg">Trung Chis Nguyen</span>
                </div>
                <p className="text-sm text-gray-600 font-medium">Machine Learning Expert</p>
             </div>
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-brand-orange font-bold tracking-widest uppercase mb-4">Giảng viên của bạn</h2>
            <h3 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Học trực tiếp từ <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">Chuyên gia thực chiến</span>
            </h3>
            
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Xin chào, mình là người sáng lập <strong>Genyu.IO</strong>. Với tư duy "Học đi đôi với hành", mình thiết kế khóa học này để giúp bạn không chỉ hiểu lý thuyết mà còn làm chủ công nghệ. Mình sẽ đồng hành cùng bạn chinh phục Gemini Nano và tạo ra những video AI đẳng cấp.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-10">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <h4 className="text-3xl font-bold text-white mb-1">7+</h4>
                <p className="text-gray-400 text-sm">Năm kinh nghiệm</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <h4 className="text-3xl font-bold text-white mb-1">50+</h4>
                <p className="text-gray-400 text-sm">Dự án AI Global</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="p-3 rounded-full bg-white/5 hover:bg-brand-blue hover:text-white transition-all transform hover:-translate-y-1">
                <Linkedin size={20} />
              </button>
              <button className="p-3 rounded-full bg-white/5 hover:bg-brand-blue hover:text-white transition-all transform hover:-translate-y-1">
                <Twitter size={20} />
              </button>
              <button className="p-3 rounded-full bg-white/5 hover:bg-brand-blue hover:text-white transition-all transform hover:-translate-y-1">
                <Globe size={20} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Instructor;
