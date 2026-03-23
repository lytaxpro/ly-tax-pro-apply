import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';

const IncomeOption = ({ title, description, checked, onChange, onFileUpload, children }) => {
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

export default function Income({ data, updateData, onNext, onBack }) {
  const { t } = useLanguage();
  const [localData, setLocalData] = useState({
    w2: data.w2 || false,
    w2File: data.w2File || null,
    w2Overtime: data.w2Overtime || '',
    w2Tips: data.w2Tips || '',
    
    form1099: data.form1099 || false,
    form1099File: data.form1099File || null,
    form1099Overtime: data.form1099Overtime || '',
    form1099Tips: data.form1099Tips || '',
    
    cashIncome: data.cashIncome || false,
    cashAmount: data.cashAmount || '',

    investment: data.investment || false,
    investmentFile: data.investmentFile || null,

    retirement: data.retirement || false,
    retirementFile: data.retirementFile || null,

    unemployment: data.unemployment || false,
    unemploymentFile: data.unemploymentFile || null,

    gambling: data.gambling || false,
    gamblingFile: data.gamblingFile || null,

    k1: data.k1 || false,
    k1File: data.k1File || null,
    
    rent: data.rent || false,
    rentFile: data.rentFile || null,
    
    crypto: data.crypto || false,
    cryptoFile: data.cryptoFile || null,
  });

  const handleToggle = (field, value) => {
    setLocalData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (field) => (e) => {
    const file = e.target.files[0];
    if (file) {
      setLocalData(prev => ({ ...prev, [field]: file }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateData(localData);
    onNext();
  };

  const renderFileStatus = (field) => {
    if (!localData[field]) return null;
    return (
      <div className="mt-3 flex items-center text-sm font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded-lg w-max">
        <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        {t.common.uploaded} {localData[field]?.name || localData[field]}
      </div>
    );
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary-900 mb-2">{t.income.title}</h2>
      <p className="text-secondary-500 text-lg mb-8 max-w-2xl">{t.income.desc}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div className="relative">
          <IncomeOption 
            title={t.income.w2} 
            description={t.income.w2Desc}
            checked={localData.w2} 
            onChange={(val) => handleToggle('w2', val)}
            onFileUpload={handleFileUpload('w2File')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.income.overtime}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.w2Overtime} onChange={(e) => handleToggle('w2Overtime', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.income.tips}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.w2Tips} onChange={(e) => handleToggle('w2Tips', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
              </div>
            </div>
          </IncomeOption>
          {renderFileStatus('w2File')}
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.form1099} 
            description={t.income.form1099Desc}
            checked={localData.form1099} 
            onChange={(val) => handleToggle('form1099', val)}
            onFileUpload={handleFileUpload('form1099File')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.income.overtime}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.form1099Overtime} onChange={(e) => handleToggle('form1099Overtime', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.income.tips}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.form1099Tips} onChange={(e) => handleToggle('form1099Tips', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
              </div>
            </div>
          </IncomeOption>
          {localData.form1099File && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.form1099File}</div>}
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.cash} 
            description={t.income.cashDesc}
            checked={localData.cashIncome} 
            onChange={(val) => handleToggle('cashIncome', val)}
            onFileUpload={null}
          >
            <div className="w-full md:w-1/2">
               <label className="block text-sm font-semibold text-secondary-700 mb-1.5">{t.income.totalAmount}</label>
               <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 font-medium">$</span>
                  <input type="number" value={localData.cashAmount} onChange={(e) => handleToggle('cashAmount', e.target.value)} className="w-full pl-8 pr-3 py-2 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="0.00" />
                </div>
            </div>
          </IncomeOption>
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.investment} 
            description={t.income.investmentDesc}
            checked={localData.investment} 
            onChange={(val) => handleToggle('investment', val)}
            onFileUpload={(e) => handleFileUpload('investmentFile', e)}
          />
          {localData.investmentFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.investmentFile}</div>}
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.retirement} 
            description={t.income.retirementDesc}
            checked={localData.retirement} 
            onChange={(val) => handleToggle('retirement', val)}
            onFileUpload={(e) => handleFileUpload('retirementFile', e)}
          />
          {localData.retirementFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.retirementFile}</div>}
        </div>

        <div className="flex items-center mt-6 mb-2 space-x-2">
          <div className="h-px bg-secondary-200 flex-1"></div>
          <span className="text-secondary-400 font-medium text-sm px-2 uppercase tracking-wider">Other Income</span>
          <div className="h-px bg-secondary-200 flex-1"></div>
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.k1} 
            description={t.income.k1Desc}
            checked={localData.k1} 
            onChange={(val) => handleToggle('k1', val)}
            onFileUpload={(e) => handleFileUpload('k1File', e)}
          />
          {localData.k1File && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.k1File}</div>}
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.unemployment} 
            description={t.income.unemploymentDesc}
            checked={localData.unemployment} 
            onChange={(val) => handleToggle('unemployment', val)}
            onFileUpload={(e) => handleFileUpload('unemploymentFile', e)}
          />
          {localData.unemploymentFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.unemploymentFile}</div>}
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.gambling} 
            description={t.income.gamblingDesc}
            checked={localData.gambling} 
            onChange={(val) => handleToggle('gambling', val)}
            onFileUpload={(e) => handleFileUpload('gamblingFile', e)}
          />
          {localData.gamblingFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.gamblingFile}</div>}
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.rent} 
            description={t.income.rentDesc}
            checked={localData.rent} 
            onChange={(val) => handleToggle('rent', val)}
            onFileUpload={(e) => handleFileUpload('rentFile', e)}
          />
          {localData.rentFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.rentFile}</div>}
        </div>

        <div className="relative">
          <IncomeOption 
            title={t.income.crypto} 
            description={t.income.cryptoDesc}
            checked={localData.crypto} 
            onChange={(val) => handleToggle('crypto', val)}
            onFileUpload={(e) => handleFileUpload('cryptoFile', e)}
          />
          {localData.cryptoFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.cryptoFile}</div>}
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
