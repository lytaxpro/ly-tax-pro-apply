import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

const AssetOption = ({ title, description, checked, onChange, onFileUpload, requiresFile }) => {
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
      
      {checked && requiresFile && (
        <div className="mt-6 pl-10 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="bg-white p-5 rounded-xl border border-primary-100 shadow-sm flex items-center justify-between">
            <div>
              <label className="block text-sm font-semibold text-primary-900 mb-1">{t.common.uploadDoc}</label>
            </div>
            <div>
              <label className="cursor-pointer bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2.5 px-5 rounded-lg transition-colors text-sm flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                {t.common.selectFile}
                <input type="file" className="hidden" onChange={onFileUpload} accept=".pdf,.png,.jpg,.jpeg" />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function Assets({ data, updateData, onNext, onBack }) {
  const { t } = useLanguage();
  const [localData, setLocalData] = useState({
    form1095A: data.form1095A || false,
    form1095AFile: data.form1095AFile || null,
    
    foreignAssets: data.foreignAssets || false,
    foreignAssetsFile: data.foreignAssetsFile || null,

    energyCredits: data.energyCredits || false,
    energyCreditsFile: data.energyCreditsFile || null,
  });

  useEffect(() => {
    updateData(localData);
  }, [localData, updateData]);

  const handleToggle = (field, value) => setLocalData(prev => ({ ...prev, [field]: value }));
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
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary-900 mb-2">{t.assets.title}</h2>
      <p className="text-secondary-500 text-lg mb-8 max-w-2xl">{t.assets.desc}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div className="relative">
          <AssetOption 
            title={t.assets.form1095A} 
            description={t.assets.form1095ADesc}
            checked={localData.form1095A} 
            onChange={(val) => handleToggle('form1095A', val)}
            requiresFile={true}
            onFileUpload={(e) => handleFileUpload('form1095AFile', e)}
            uploadedFile={localData.form1095AFile}
          />
        </div>

        <div className="relative">
          <AssetOption 
            title={t.assets.foreignAssets} 
            description={t.assets.foreignAssetsDesc}
            checked={localData.foreignAssets} 
            onChange={(val) => handleToggle('foreignAssets', val)}
            requiresFile={true}
            onFileUpload={(e) => handleFileUpload('foreignAssetsFile', e)}
          />
          {localData.foreignAssetsFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10 hidden md:flex"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.foreignAssetsFile}</div>}
        </div>

        <div className="relative mb-6">
          <AssetOption 
            title={t.assets.energyCredits} 
            description={t.assets.energyCreditsDesc}
            checked={localData.energyCredits} 
            onChange={(val) => handleToggle('energyCredits', val)}
            requiresFile={true}
            onFileUpload={(e) => handleFileUpload('energyCreditsFile', e)}
          />
          {localData.energyCreditsFile && <div className="absolute font-medium bottom-5 right-6 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1 z-10 hidden md:flex"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> {t.common.uploaded} {localData.energyCreditsFile}</div>}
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
