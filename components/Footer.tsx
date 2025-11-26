import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-blue to-brand-orange rounded-lg flex items-center justify-center text-white font-bold text-lg">
                G
              </div>
              <span className="text-xl font-bold text-brand-dark">
                Genyu<span className="text-brand-blue">.IO</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Nền tảng học lập trình AI tiên phong tại Việt Nam. Chuyên sâu về Google Gemini Nano và Generative Video Technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-800 mb-4">Khóa học</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-blue transition-colors">Gemini Nano Master</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Kling AI Video</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Prompt Engineering</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4">Tài nguyên</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-blue transition-colors">Blog công nghệ</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">E-book miễn phí</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Cộng đồng Discord</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4">Liên hệ</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>contact@genyu.io</li>
              <li>+84 909 123 456</li>
              <li>Ho Chi Minh City, Vietnam</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2024 Genyu.IO. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-600">Điều khoản</a>
            <a href="#" className="hover:text-gray-600">Bảo mật</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;