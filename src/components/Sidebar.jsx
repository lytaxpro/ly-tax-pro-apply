import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';

export default function Sidebar({ currentStep, onStepChange }) {
  const { toggleLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const steps = t.sidebar.steps;

  const handleStepClick = (id) => {
    if (onStepChange) onStepChange(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Top Navbar - Always visible on small screens */}
      <div className="md:hidden flex items-center justify-between bg-[#0A192F] text-white p-4 shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">{t.sidebar.title}</h1>
            <p className="text-primary-300 text-xs font-medium">Step {currentStep} of {steps.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleLanguage} 
            className="bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold py-1.5 px-2 rounded uppercase tracking-wider transition-colors"
          >
            {t.sidebar.toggleLang}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-1.5 bg-white/10 hover:bg-white/20 rounded-md text-white transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop Sidebar & Mobile Dropdown Menu Container */}
      <aside className={`
        ${isOpen ? 'flex' : 'hidden'} 
        md:flex w-full md:w-80 bg-[#0A192F] text-white p-6 md:p-8 md:min-h-screen flex-col relative z-30 shadow-xl border-r border-white/10
      `}>
        
        {/* Toggle Lang Button: Desktop only */}
        <div className="hidden md:block absolute top-6 right-6">
          <button 
            onClick={toggleLanguage}
            className="bg-white/10 hover:bg-white/20 transition-colors text-white text-xs font-bold py-1.5 px-3 rounded-md uppercase tracking-wider shadow"
          >
            {t.sidebar.toggleLang}
          </button>
        </div>

        {/* Branding Area: Desktop only */}
        <div className="hidden md:block mb-12 mt-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">{t.sidebar.title}</h1>
              <p className="text-primary-300 text-sm font-medium">{t.sidebar.subtitle}</p>
            </div>
          </div>
        </div>
        
        {/* Navigation List */}
        <nav className="flex-1 mt-4 md:mt-0">
          <ul className="space-y-6">
            {steps.map((step, index) => {
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <li key={step.id} className="relative cursor-pointer group" onClick={() => handleStepClick(step.id)}>
                  {/* Vertical Progress Connector Line */}
                  {index !== steps.length - 1 && (
                    <div className={`absolute top-8 left-4 w-0.5 h-12 -ml-px ${isCompleted ? 'bg-primary-500' : 'bg-gray-700'}`}></div>
                  )}
                  
                  <div className="flex items-start gap-4">
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-md z-10 transition-all duration-300
                      ${isActive ? 'bg-primary-500 text-white ring-4 ring-primary-500/30 scale-110' : 
                        isCompleted ? 'bg-primary-500 text-white' : 'bg-gray-800 text-gray-400 group-hover:bg-gray-700 group-hover:text-white'}
                    `}>
                      {isCompleted ? (
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      ) : (
                        step.id
                      )}
                    </div>
                    <div className="pt-1.5 flex-1">
                      <span className={`block text-sm font-semibold transition-colors duration-300 ${isActive ? 'text-white' : isCompleted ? 'text-gray-300' : 'text-gray-500 group-hover:text-gray-300'}`}>
                        {step.title}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Support Section: Desktop only */}
        <div className="mt-12 pt-8 border-t border-white/10 hidden md:block">
          <div className="bg-white/5 rounded-xl p-5 border border-white/10 backdrop-blur-sm">
            <p className="text-sm font-medium text-gray-300 mb-1">{t.sidebar.needHelp}</p>
            <p className="text-xs text-gray-500 mb-4">{t.sidebar.supportText}</p>
            <button className="w-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
              {t.sidebar.contactBtn}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
