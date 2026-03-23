import { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import PersonalInfo from './components/PersonalInfo';
import Income from './components/Income';
import Expenses from './components/Expenses';
import Assets from './components/Assets';
import SelfEmployed from './components/SelfEmployed';
import California from './components/California';
import Review from './components/Review';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    personal: { dependents: [] },
    income: {},
    expenses: {},
    assets: {},
    selfEmployed: {},
    california: {}
  });

  const handleNext = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => Math.min(prev + 1, 7));
  };

  const handleBack = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Wrapped in useCallback to prevent child component useEffects from firing infinitely
  const updateFormData = useCallback((section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  }, []);

  // Handler for direct sidebar navigation
  const setStepDirectly = (stepId) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(stepId);
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1: return <PersonalInfo data={formData.personal} updateData={(d) => updateFormData('personal', d)} onNext={handleNext} />;
      case 2: return <Income data={formData.income} updateData={(d) => updateFormData('income', d)} onNext={handleNext} onBack={handleBack} />;
      case 3: return <Expenses data={formData.expenses} updateData={(d) => updateFormData('expenses', d)} onNext={handleNext} onBack={handleBack} />;
      case 4: return <Assets data={formData.assets} updateData={(d) => updateFormData('assets', d)} onNext={handleNext} onBack={handleBack} />;
      case 5: return <SelfEmployed data={formData.selfEmployed} updateData={(d) => updateFormData('selfEmployed', d)} onNext={handleNext} onBack={handleBack} />;
      case 6: return <California data={formData.california} updateData={(d) => updateFormData('california', d)} onNext={handleNext} onBack={handleBack} />;
      case 7: return <Review fullFormData={formData} onBack={handleBack} />;
      default: return <PersonalInfo />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary-50 flex flex-col md:flex-row font-sans text-secondary-900">
      <Sidebar currentStep={currentStep} onStepChange={setStepDirectly} />
      
      <main className="flex-1 overflow-y-auto min-h-screen relative">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50 z-0"></div>
        
        <div className="max-w-4xl mx-auto p-4 md:p-12 relative z-10 w-full min-h-full flex flex-col justify-center">
          <div className="glass-panel p-5 sm:p-8 md:p-14 min-h-[70vh] flex flex-col drop-shadow-sm w-full mx-auto relative overflow-hidden bg-white/80 md:rounded-3xl rounded-2xl">
            {renderStep()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
