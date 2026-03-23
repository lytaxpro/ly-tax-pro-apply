import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

const ExpenseOption = ({ title, description, checked, onChange, onFileUpload, children }) => {
  const { t } = useLanguage();
  return (
    <div className={`p-5 md:p-6 border-2 rounded-2xl transition-all duration-300 ${checked ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500/10' : 'border-secondary-200 hover:border-primary-300 hover:shadow-sm bg-white'}`}>
      <label className="flex items-start gap-4 cursor-pointer">
        <div className="pt-0.5 relative">
          <input 
            type="checkbox" 
            checked={checked} 
            onChange={(e) => onChange(e.target.checked)} 
            className="peer sr-only"
          />
          <div className="w-6 h-6 border-2 border-secondary-300 rounded peer-checked:bg-primary-500 peer-checked:border-primary-500 flex items-center justify-center transition-colors">
            <svg className={`w-4 h-4 text-white transition-transform ${checked ? 'scale-100' : 'scale-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          </div>
        </div>
        <div className="flex-1">
          <div className={`font-semibold text-lg transition-colors ${checked ? 'text-primary-900' : 'text-secondary-900'}`}>{title}</div>
          {description && <div className="text-secondary-500 text-sm mt-1.5 leading-relaxed">{description}</div>}
        </div>
      </label>
      
      {checked && (
        <div className="mt-6 md:pl-10 animate-in fade-in slide-in-from-top-2 duration-300 space-y-4">
          
          {children && (
            <div className="bg-white p-5 rounded-xl border border-primary-100 shadow-sm">
              {children}
            </div>
          )}

          {onFileUpload && (
            <>
              <div className="bg-white p-5 rounded-xl border border-primary-100 shadow-sm items-center justify-between hidden md:flex">
                <div>
                  <label className="block text-sm font-semibold text-primary-900 mb-1">{t.common.uploadDoc}</label>
                  <div className="text-sm text-secondary-500">{t.common.uploadLimits}</div>
                </div>
                <div>
                  <label className="cursor-pointer bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2.5 px-5 rounded-lg transition-colors text-sm flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                    {t.common.selectFile}
                    <input type="file" className="hidden" onChange={onFileUpload} accept=".pdf,.png,.jpg,.jpeg" />
                  </label>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-primary-100 shadow-sm md:hidden block">
                <label className="block text-sm font-semibold text-primary-900 mb-3">{t.common.uploadDoc}</label>
                <label className="cursor-pointer bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2.5 px-4 w-full rounded-lg transition-colors text-sm flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                  {t.common.selectFile}
                  <input type="file" className="hidden" onChange={onFileUpload} accept=".pdf,.png,.jpg,.jpeg" />
                </label>
                <div className="text-xs text-secondary-500 text-center mt-2">{t.common.uploadLimits}</div>
              </div>
            </>
          )}

        </div>
      )}
    </div>
  );
};

export default function Expenses({ data, updateData, onNext, onBack }) {
  const { t } = useLanguage();
  const [localData, setLocalData] = useState({
    housing: data.housing || false,
    housingFile: data.housingFile || null,
    mortgageInterest: data.mortgageInterest || '',
    propertyTaxAmount: data.propertyTaxAmount || '',
    
    education: data.education || false,
    educationFile: data.educationFile || null,
    tuition: data.tuition || '',
    studentLoan: data.studentLoan || '',

    medical: data.medical || false,
    medicalAmount: data.medicalAmount || '',
    medicalFile: data.medicalFile || null,
    
    donations: data.donations || false,
    donationsAmount: data.donationsAmount || '',
    donationsFile: data.donationsFile || null,

    stateTaxes: data.stateTaxes || false,
    stateTaxesAmount: data.stateTaxesAmount || '',
    stateTaxesFile: data.stateTaxesFile || null,

    vehicleLoan: data.vehicleLoan || false,
    autoLoanInterest: data.autoLoanInterest || '',
  });

  useEffect(() => {
    updateData(localData);
  }, [localData, updateData]);

  const handleToggle = (field, value) => {
    setLocalData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (field, e) => {
    const file = e.target.files[0];
    if (file) {
      setLocalData(prev => ({ ...prev, [field]: file }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary-900 mb-2">{t.expenses.title}</h2>
      <p className="text-secondary-500 text-lg mb-8 max-w-2xl">{t.expenses.desc}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Housing */}
        <div className="relative">
          <ExpenseOption 
            title={t.expenses.housing} 
            description={t.expenses.housingDesc}
            checked={localData.housing} 
            onChange={(val) => handleToggle('housing', val)}
            onFileUpload={(e) => handleFileUpload('housingFile', e)}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.expenses.mortgageInterest}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.mortgageInterest} onChange={(e) => handleToggle('mortgageInterest', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.expenses.propTax}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.propertyTaxAmount} onChange={(e) => handleToggle('propertyTaxAmount', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
              </div>
            </div>
          </ExpenseOption>
          {localData.housingFile && (
            <div className="mt-3 flex items-center text-sm font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded-lg w-max shadow-sm">
              <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              {t.common.uploaded} {localData.housingFile?.name || localData.housingFile}
            </div>
          )}
        </div>

        {/* Education */}
        <div className="relative">
          <ExpenseOption 
            title={t.expenses.education} 
            description={t.expenses.educationDesc}
            checked={localData.education} 
            onChange={(val) => handleToggle('education', val)}
            onFileUpload={(e) => handleFileUpload('educationFile', e)}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.expenses.tuition}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.tuition} onChange={(e) => handleToggle('tuition', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.expenses.studentLoan}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.studentLoan} onChange={(e) => handleToggle('studentLoan', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
              </div>
            </div>
          </ExpenseOption>
          {localData.educationFile && (
            <div className="mt-3 flex items-center text-sm font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded-lg w-max shadow-sm">
              <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              {t.common.uploaded} {localData.educationFile?.name || localData.educationFile}
            </div>
          )}
        </div>

        {/* Medical */}
        <div className="relative">
          <ExpenseOption 
            title={t.expenses.medical} 
            description={t.expenses.medicalDesc}
            checked={localData.medical} 
            onChange={(val) => handleToggle('medical', val)}
            onFileUpload={(e) => handleFileUpload('medicalFile', e)}
          >
            <div className="w-full md:w-1/2">
              <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.expenses.amount}</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                <input type="number" value={localData.medicalAmount} onChange={(e) => handleToggle('medicalAmount', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
              </div>
            </div>
          </ExpenseOption>
          {localData.medicalFile && (
            <div className="mt-3 flex items-center text-sm font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded-lg w-max shadow-sm">
              <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              {t.common.uploaded} {localData.medicalFile?.name || localData.medicalFile}
            </div>
          )}
        </div>

        {/* Donations */}
        <div className="relative">
          <ExpenseOption 
            title={t.expenses.donations} 
            description={t.expenses.donationsDesc}
            checked={localData.donations} 
            onChange={(val) => handleToggle('donations', val)}
            onFileUpload={(e) => handleFileUpload('donationsFile', e)}
          >
            <div className="w-full md:w-1/2">
              <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.expenses.amount}</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                <input type="number" value={localData.donationsAmount} onChange={(e) => handleToggle('donationsAmount', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
              </div>
            </div>
          </ExpenseOption>
          {localData.donationsFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10 hidden md:flex"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.donationsFile}</div>}
        </div>

        {/* State Taxes */}
        <div className="relative">
          <ExpenseOption 
            title={t.expenses.stateTaxes} 
            description={t.expenses.stateTaxesDesc}
            checked={localData.stateTaxes} 
            onChange={(val) => handleToggle('stateTaxes', val)}
            onFileUpload={(e) => handleFileUpload('stateTaxesFile', e)}
          >
            <div className="w-full md:w-1/2">
              <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.expenses.stateTaxesAmount}</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                <input type="number" value={localData.stateTaxesAmount} onChange={(e) => handleToggle('stateTaxesAmount', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
              </div>
            </div>
          </ExpenseOption>
          {localData.stateTaxesFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10 hidden md:flex"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.stateTaxesFile}</div>}
        </div>

        {/* Vehicle Loan */}
        <div className="relative">
          <ExpenseOption 
            title={t.expenses.vehicleLoan} 
            description={t.expenses.vehicleLoanDesc}
            checked={localData.vehicleLoan} 
            onChange={(val) => handleToggle('vehicleLoan', val)}
            onFileUpload={null}
          >
            <div className="pt-2">
              <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.expenses.autoLoanInterest}</label>
              <div className="relative w-full md:w-1/2">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                <input type="number" value={localData.autoLoanInterest} onChange={(e) => handleToggle('autoLoanInterest', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
              </div>
            </div>
          </ExpenseOption>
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
