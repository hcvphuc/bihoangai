
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onLoginClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLoginClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLoginAction = () => {
    if (onLoginClick) onLoginClick();
    setMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = '#'}>
          <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-brand-orange rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
            G
          </div>
          <span className="text-2xl font-bold text-brand-dark tracking-tight">
            Genyu<span className="text-brand-blue">.IO</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#courses" className="text-gray-600 hover:text-brand-blue font-medium transition-colors">Khóa học</a>
          <a href="#instructor" className="text-gray-600 hover:text-brand-blue font-medium transition-colors">Giảng viên</a>
          <a href="#about" className="text-gray-600 hover:text-brand-blue font-medium transition-colors">Về chúng tôi</a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={onLoginClick}
            className="px-5 py-2.5 text-brand-blue font-semibold hover:bg-blue-50 rounded-full transition-all"
          >
            Đăng nhập
          </button>
          <button 
            onClick={onLoginClick}
            className="px-6 py-2.5 bg-brand-orange text-white font-bold rounded-full shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all transform active:scale-95"
          >
            Đăng ký học ngay
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 shadow-xl flex flex-col gap-4 animate-fade-in">
          <a href="#courses" className="text-lg font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Khóa học</a>
          <a href="#instructor" className="text-lg font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Giảng viên</a>
          <a href="#about" className="text-lg font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Về chúng tôi</a>
          <div className="h-px bg-gray-100 my-2"></div>
          <button 
            onClick={handleLoginAction}
            className="w-full py-3 text-center text-brand-blue font-bold bg-blue-50 rounded-xl"
          >
            Đăng nhập
          </button>
          <button 
            onClick={handleLoginAction}
            className="w-full py-3 text-center bg-brand-orange text-white font-bold rounded-xl shadow-md"
          >
            Đăng ký học ngay
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
