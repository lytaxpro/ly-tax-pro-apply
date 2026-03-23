import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

export default function California({ data, updateData, onNext, onBack }) {
  const { t } = useLanguage();
  const [localData, setLocalData] = useState({
    daysResided: data.daysResided || '',
    rented: data.rented || false,
    healthInsurance: data.healthInsurance || false,
  });

  useEffect(() => {
    updateData(localData);
  }, [localData, updateData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLocalData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary-900 mb-2">{t.california.title}</h2>
      <p className="text-secondary-500 text-lg mb-8 max-w-2xl">{t.california.desc}</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        <div>
          <label className="block text-sm font-semibold text-secondary-800 mb-2">{t.california.daysResided}</label>
          <input 
            type="number" 
            name="daysResided" 
            value={localData.daysResided} 
            onChange={handleChange} 
            className="w-full md:w-1/2 px-4 py-3 bg-white border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm"
            placeholder="365"
            min="0"
            max="365"
            required
          />
        </div>

        <div className="p-5 border-2 border-secondary-200 rounded-2xl bg-white shadow-sm hover:border-primary-300 transition-colors">
          <label className="flex items-center gap-4 cursor-pointer">
            <input 
              type="checkbox" 
              name="rented" 
              checked={localData.rented} 
              onChange={handleChange} 
              className="w-5 h-5 text-primary-600 focus:ring-primary-500 rounded border-secondary-300 shadow-sm" 
            />
            <span className="font-semibold text-lg text-secondary-900">{t.california.rented}</span>
          </label>
        </div>

        <div className="p-5 border-2 border-secondary-200 rounded-2xl bg-white shadow-sm hover:border-primary-300 transition-colors">
          <label className="flex items-start gap-4 cursor-pointer">
            <input 
              type="checkbox" 
              name="healthInsurance" 
              checked={localData.healthInsurance} 
              onChange={handleChange} 
              className="w-5 h-5 mt-1 text-primary-600 focus:ring-primary-500 rounded border-secondary-300 shadow-sm" 
            />
            <div>
              <span className="font-semibold text-lg text-secondary-900 block">{t.california.healthInsurance}</span>
              <span className="text-sm text-secondary-500 block mt-1">{t.california.healthInsuranceDesc}</span>
            </div>
          </label>
        </div>

        <div className="pt-8 mt-8 border-t border-secondary-200 flex justify-between items-center">
          <button type="button" onClick={onBack} className="bg-white border-2 border-secondary-200 hover:border-secondary-300 hover:bg-secondary-50 text-secondary-700 font-semibold py-3.5 px-8 rounded-xl transition-all shadow-sm">
            {t.common.back}
          </button>
          <button type="submit" className="bg-primary-600 hover:bg-primary-500 text-white font-semibold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-primary-500/30 transition-all flex items-center gap-2 text-lg transform hover:-translate-y-0.5">
            {t.common.continue}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </div>
      </form>
    </div>
  );
}
