
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Instructor from './components/Instructor';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'login'>('home');

  const handleLoginClick = () => {
    setCurrentView('login');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    window.scrollTo(0, 0);
  };

  if (currentView === 'login') {
    return <LoginPage onBack={handleBackToHome} />;
  }

  return (
    <div className="min-h-screen bg-brand-light font-sans text-brand-dark selection:bg-brand-blue selection:text-white">
      <Navbar onLoginClick={handleLoginClick} />
      <main>
        <Hero onRegisterClick={handleLoginClick} />
        <Courses />
        <Instructor />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;
