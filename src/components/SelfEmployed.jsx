import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

export default function SelfEmployed({ data, updateData, onNext, onBack }) {
  const { t } = useLanguage();
  const [localData, setLocalData] = useState({
    businessExpenses: data.businessExpenses || '',
    businessExpensesFile: data.businessExpensesFile || null,
    
    vehicleMileage: data.vehicleMileage || '',
    vehicleTotalMileage: data.vehicleTotalMileage || '',
    vehicleYear: data.vehicleYear || '',
    vehicleMake: data.vehicleMake || '',
    vehicleModel: data.vehicleModel || '',
    
    homeOfficeSquareFootage: data.homeOfficeSquareFootage || '',
    totalHomeSquareFootage: data.totalHomeSquareFootage || '',
    homeOfficeFile: data.homeOfficeFile || null,
  });

  useEffect(() => {
    updateData(localData);
  }, [localData, updateData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (field, e) => {
    const file = e.target.files[0];
    if (file) setLocalData(prev => ({ ...prev, [field]: file }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary-900 mb-2">{t.selfEmployed.title}</h2>
      <p className="text-secondary-500 text-lg mb-8 max-w-2xl">{t.selfEmployed.desc}</p>

      <form onSubmit={handleSubmit} className="space-y-10">
        
        {/* Business Expenses */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold border-b pb-3 mb-5 border-secondary-200 text-secondary-800">{t.selfEmployed.opExpenses}</h3>
          
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.selfEmployed.bizExp}</label>
            <p className="text-sm text-secondary-500 mb-3">{t.selfEmployed.bizExpDesc}</p>
            <div className="relative md:w-1/2">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
              <input 
                type="number" 
                name="businessExpenses" 
                value={localData.businessExpenses} 
                onChange={handleChange} 
                className="w-full pl-8 pr-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" 
                placeholder="0.00" 
              />
            </div>
          </div>
          
          <div className="pt-2 md:w-1/2">
            <label className="block text-sm font-semibold text-primary-900 mb-2">{t.common.uploadDoc}</label>
            <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2.5 px-5 rounded-lg transition-colors text-sm items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              {t.common.selectFile}
              <input type="file" className="hidden" onChange={(e) => handleFileUpload('businessExpensesFile', e)} accept=".pdf,.png,.jpg,.jpeg" />
            </label>
            {localData.businessExpensesFile && <span className="ml-3 text-sm text-green-600 font-medium">✓ {t.common.uploaded} {localData.businessExpensesFile?.name || localData.businessExpensesFile}</span>}
          </div>
        </section>

        {/* Vehicle Mileage */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold border-b pb-3 mb-5 border-secondary-200 text-secondary-800">{t.selfEmployed.vehicleUse}</h3>
          <p className="text-sm text-secondary-500 mb-3">{t.selfEmployed.milesDesc}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.selfEmployed.vehicleYear}</label>
              <input type="text" name="vehicleYear" value={localData.vehicleYear} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder="2020" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.selfEmployed.vehicleMake}</label>
              <input type="text" name="vehicleMake" value={localData.vehicleMake} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder="Toyota" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.selfEmployed.vehicleModel}</label>
              <input type="text" name="vehicleModel" value={localData.vehicleModel} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder="Camry" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.selfEmployed.miles}</label>
              <div className="relative flex items-center">
                <input type="number" name="vehicleMileage" value={localData.vehicleMileage} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder="0" />
                <span className="absolute right-4 text-secondary-500 font-medium">miles</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.selfEmployed.totalMiles}</label>
              <div className="relative flex items-center">
                <input type="number" name="vehicleTotalMileage" value={localData.vehicleTotalMileage} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder="0" />
                <span className="absolute right-4 text-secondary-500 font-medium">miles</span>
              </div>
            </div>
          </div>
        </section>

        {/* Home Office */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold border-b pb-3 mb-5 border-secondary-200 text-secondary-800">{t.selfEmployed.homeOffice}</h3>
          <p className="text-sm text-secondary-500 mb-4">{t.selfEmployed.homeOfficeDesc}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.selfEmployed.sqftOffice}</label>
              <div className="relative flex items-center">
                <input type="number" name="homeOfficeSquareFootage" value={localData.homeOfficeSquareFootage} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder="0" />
                <span className="absolute right-4 text-secondary-500 font-medium">sq ft</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.selfEmployed.sqftTotal}</label>
              <div className="relative flex items-center">
                <input type="number" name="totalHomeSquareFootage" value={localData.totalHomeSquareFootage} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder="0" />
                <span className="absolute right-4 text-secondary-500 font-medium">sq ft</span>
              </div>
            </div>
          </div>

          <div className="pt-3">
            <label className="block text-sm font-semibold text-primary-900 mb-2">{t.common.uploadDoc}</label>
            <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2.5 px-5 rounded-lg transition-colors text-sm items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              {t.common.selectFile}
              <input type="file" className="hidden" onChange={(e) => handleFileUpload('homeOfficeFile', e)} accept=".pdf,.png,.jpg,.jpeg" />
            </label>
            {localData.homeOfficeFile && <span className="ml-3 text-sm text-green-600 font-medium">✓ {t.common.uploaded} {localData.homeOfficeFile?.name || localData.homeOfficeFile}</span>}
          </div>
        </section>

        <div className="pt-8 border-t border-secondary-200 flex justify-between items-center">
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
