import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

export default function PersonalInfo({ data, updateData, onNext }) {
  const { t } = useLanguage();
  
  const [localData, setLocalData] = useState({
    firstName: data.firstName || '',
    lastName: data.lastName || '',
    dob: data.dob || '',
    ssn: data.ssn || '',
    phone: data.phone || '',
    email: data.email || '',
    idFile: data.idFile || null,
    occupation: data.occupation || '',
    address: data.address || '',
    maritalStatus: data.maritalStatus || 'Single',
    spouseFirstName: data.spouseFirstName || '',
    spouseLastName: data.spouseLastName || '',
    spouseDob: data.spouseDob || '',
    spouseSsn: data.spouseSsn || '',
    spouseEmail: data.spouseEmail || '',
    spouseOccupation: data.spouseOccupation || '',
    spouseIdFile: data.spouseIdFile || null,
    dependents: data.dependents || [],
    childcare: data.childcare || false,
    childcareName: data.childcareName || '',
    childcareAddress: data.childcareAddress || '',
    childcareTaxId: data.childcareTaxId || '',
    childcareAmount: data.childcareAmount || '',
    childcareFile: data.childcareFile || null,
    routingNumber: data.routingNumber || '',
    accountNumber: data.accountNumber || '',
    accountType: data.accountType || 'Checking',
    bankImageFile: data.bankImageFile || null,
    lastYearTaxFile: data.lastYearTaxFile || null,
  });

  useEffect(() => {
    updateData(localData);
  }, [localData, updateData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalData(prev => ({ ...prev, [name]: value }));
  };

  const addDependent = () => {
    setLocalData(prev => ({
      ...prev,
      dependents: [...prev.dependents, { firstName: '', lastName: '', dob: '', ssn: '', relationship: '', daysLivedUS: '', residencyProofFile: null, idFile: null }]
    }));
  };

  const updateDependent = (index, field, value) => {
    const newDeps = [...localData.dependents];
    newDeps[index][field] = value;
    setLocalData(prev => ({ ...prev, dependents: newDeps }));
  };

  const removeDependent = (index) => {
    setLocalData(prev => ({
      ...prev,
      dependents: prev.dependents.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary-900 mb-2">{t.personal.title}</h2>
      <p className="text-secondary-500 text-lg mb-8 max-w-2xl">{t.personal.desc}</p>

      <form onSubmit={handleSubmit} className="space-y-10">
        <section className="space-y-4">
          <h3 className="text-xl font-semibold border-b pb-3 mb-5 border-secondary-200 text-secondary-800">{t.personal.yourDetails}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.firstName}</label>
              <input required type="text" name="firstName" value={localData.firstName} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.lastName}</label>
              <input required type="text" name="lastName" value={localData.lastName} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.dob}</label>
              <input required type="text" name="dob" value={localData.dob} onChange={handleChange} placeholder={t.personal.dobPlaceholder} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm text-secondary-900" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.ssn}</label>
              <input required type="text" name="ssn" value={localData.ssn} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.phone}</label>
              <input required type="tel" name="phone" value={localData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.email}</label>
              <input required type="email" name="email" value={localData.email} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.address}</label>
              <input required type="text" name="address" value={localData.address} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder={t.personal.addressPlaceholder} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.occupation}</label>
              <input required type="text" name="occupation" value={localData.occupation} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" placeholder={t.personal.occPlaceholder} />
            </div>
            <div className="md:col-span-2 mt-2">
              <label className="block text-sm font-semibold text-primary-900 mb-1">{t.personal.uploadId}</label>
              <p className="text-secondary-500 text-xs mb-3">{t.personal.uploadIdDesc}</p>
              <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2 px-4 rounded-lg transition-colors text-sm items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                {t.common.selectFile}
                <input type="file" className="hidden"                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setLocalData(prev => ({ ...prev, idFile: file }));
                }} accept=".pdf,.png,.jpg,.jpeg" />
              </label>
              {localData.idFile && <span className="ml-3 text-sm text-green-600 font-medium">✓ {t.common.uploaded} {localData.idFile?.name || localData.idFile}</span>}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-semibold border-b pb-3 mb-5 border-secondary-200 text-secondary-800">{t.personal.maritalStatus}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className={`cursor-pointer border-2 rounded-xl p-5 flex items-center gap-4 transition-all hover:shadow-md ${localData.maritalStatus === 'Single' ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500/20' : 'border-secondary-200 hover:border-primary-300'}`}>
              <input type="radio" name="maritalStatus" value="Single" checked={localData.maritalStatus === 'Single'} onChange={handleChange} className="w-5 h-5 text-primary-600 focus:ring-primary-500" />
              <div className="font-semibold text-lg text-secondary-800">{t.personal.single}</div>
            </label>
            <label className={`cursor-pointer border-2 rounded-xl p-5 flex items-center gap-4 transition-all hover:shadow-md ${localData.maritalStatus === 'Married' ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500/20' : 'border-secondary-200 hover:border-primary-300'}`}>
              <input type="radio" name="maritalStatus" value="Married" checked={localData.maritalStatus === 'Married'} onChange={handleChange} className="w-5 h-5 text-primary-600 focus:ring-primary-500" />
              <div className="font-semibold text-lg text-secondary-800">{t.personal.married}</div>
            </label>
          </div>
        </section>

        {localData.maritalStatus === 'Married' && (
          <section className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300 bg-primary-50/50 p-6 rounded-2xl border border-primary-100">
            <h3 className="text-xl font-semibold border-b border-primary-200 pb-3 mb-5 text-primary-900">{t.personal.spouseDetails}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.spouseFirstName}</label>
                <input required type="text" name="spouseFirstName" value={localData.spouseFirstName} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.spouseLastName}</label>
                <input required type="text" name="spouseLastName" value={localData.spouseLastName} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.spouseDob}</label>
                <input required type="text" name="spouseDob" value={localData.spouseDob} onChange={handleChange} placeholder={t.personal.dobPlaceholder} className="w-full px-4 py-3 bg-white border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm text-secondary-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.spouseSsn}</label>
                <input required type="text" name="spouseSsn" value={localData.spouseSsn} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.spouseEmail}</label>
                <input required type="email" name="spouseEmail" value={localData.spouseEmail} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.spouseOccupation}</label>
                <input required type="text" name="spouseOccupation" value={localData.spouseOccupation} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
              </div>
              <div className="md:col-span-2 pt-2 border-t border-primary-200/50">
                <label className="block text-sm font-semibold text-primary-900 mb-1">{t.personal.uploadId}</label>
                <p className="text-secondary-500 text-xs mb-3">{t.personal.uploadIdDesc}</p>
                <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2 px-4 rounded-lg transition-colors text-sm items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                  {t.common.selectFile}
                  <input type="file" className="hidden" onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) setLocalData(prev => ({ ...prev, spouseIdFile: file }));
                  }} accept=".pdf,.png,.jpg,.jpeg" />
                </label>
                {localData.spouseIdFile && <span className="ml-3 text-sm text-green-600 font-medium">✓ {t.common.uploaded} {localData.spouseIdFile?.name || localData.spouseIdFile}</span>}
              </div>
            </div>
          </section>
        )}

        <section className="space-y-4">
          <div className="flex justify-between items-end border-b pb-3 mb-5 border-secondary-200">
            <div>
              <h3 className="text-xl font-semibold text-secondary-800">{t.personal.dependents}</h3>
              <p className="text-secondary-500 text-sm mt-1">{t.personal.dependentsDesc}</p>
            </div>
          </div>
          
          <div className="space-y-6">
            {localData.dependents.map((dep, index) => (
              <div key={index} className="p-6 border-2 border-secondary-200 rounded-2xl bg-white shadow-sm relative group hover:border-primary-200 transition-colors duration-300">
                <button type="button" onClick={() => removeDependent(index)} className="absolute top-4 right-4 text-secondary-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors text-sm font-medium flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 z-10 bg-white">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  {t.personal.removeDependent}
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  <div>
                    <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">{t.personal.firstName}</label>
                    <input required type="text" value={dep.firstName} onChange={(e) => updateDependent(index, 'firstName', e.target.value)} className="w-full px-4 py-2.5 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">{t.personal.lastName}</label>
                    <input required type="text" value={dep.lastName} onChange={(e) => updateDependent(index, 'lastName', e.target.value)} className="w-full px-4 py-2.5 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">{t.personal.dob}</label>
                    <input required type="text" value={dep.dob} onChange={(e) => updateDependent(index, 'dob', e.target.value)} placeholder={t.personal.dobPlaceholder} className="w-full px-4 py-2.5 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow text-secondary-900" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">{t.personal.ssn}</label>
                    <input required type="text" value={dep.ssn} onChange={(e) => updateDependent(index, 'ssn', e.target.value)} className="w-full px-4 py-2.5 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">{t.personal.relationship}</label>
                    <select required value={dep.relationship} onChange={(e) => updateDependent(index, 'relationship', e.target.value)} className="w-full px-4 py-2.5 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow cursor-pointer">
                      <option value="">{t.personal.relOptions.select}</option>
                      <option value="Son">{t.personal.relOptions.son}</option>
                      <option value="Daughter">{t.personal.relOptions.daughter}</option>
                      <option value="Parent">{t.personal.relOptions.parent}</option>
                      <option value="Other">{t.personal.relOptions.other}</option>
                    </select>
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5 truncate" title={t.personal.daysLivedUS}>{t.personal.daysLivedUS}</label>
                    <input required type="number" min="0" max="365" value={dep.daysLivedUS || ''} onChange={(e) => updateDependent(index, 'daysLivedUS', e.target.value)} className="w-full px-4 py-2.5 bg-secondary-50 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-shadow" placeholder="e.g. 365" />
                  </div>
                  
                  <div className="md:col-span-2 mt-2 pt-5 border-t border-secondary-100 flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                      <label className="block text-sm font-semibold text-primary-900 mb-1">{t.personal.proofOfResidency}</label>
                      <p className="text-secondary-500 text-xs mb-3">{t.personal.proofOfResidencyDesc}</p>
                      <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2 px-4 rounded-lg transition-colors text-sm items-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                        {t.common.selectFile}
                        <input type="file" className="hidden" onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) updateDependent(index, 'residencyProofFile', file);
                        }} accept=".pdf,.png,.jpg,.jpeg" />
                      </label>
                      {dep.residencyProofFile && <span className="ml-3 text-sm text-green-600 font-medium block mt-2">✓ {t.common.uploaded} {dep.residencyProofFile?.name || dep.residencyProofFile}</span>}
                    </div>

                    <div className="flex-1 border-t border-secondary-100 md:border-t-0 md:border-l md:pl-6 pt-4 md:pt-0">
                      <label className="block text-sm font-semibold text-primary-900 mb-1">{t.personal.uploadId}</label>
                      <p className="text-secondary-500 text-xs mb-3">{t.personal.uploadIdDesc}</p>
                      <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2 px-4 rounded-lg transition-colors text-sm items-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                        {t.common.selectFile}
                        <input type="file" className="hidden" onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) updateDependent(index, 'idFile', file);
                        }} accept=".pdf,.png,.jpg,.jpeg" />
                      </label>
                      {dep.idFile && <span className="ml-3 text-sm text-green-600 font-medium block mt-2">✓ {t.common.uploaded} {dep.idFile?.name || dep.idFile}</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button type="button" onClick={addDependent} className="mt-4 flex items-center justify-center gap-2 w-full px-6 py-4 border-2 border-dashed border-primary-300 text-primary-600 font-semibold rounded-xl hover:bg-primary-50 hover:border-primary-500 hover:text-primary-700 transition-colors shadow-sm bg-white">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            {t.common.addDependent}
          </button>

          <div className="mt-8 p-6 md:p-8 border-2 border-primary-200 rounded-2xl bg-primary-50/50 shadow-sm transition-all">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={localData.childcare} onChange={(e) => setLocalData(prev => ({ ...prev, childcare: e.target.checked }))} className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500" />
              <span className="font-semibold text-lg text-secondary-900">{t.personal.childcareExpenses}</span>
            </label>
            
            {localData.childcare && (
              <div className="mt-6 pt-6 border-t border-primary-200/60 animate-in fade-in slide-in-from-top-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-800 mb-1.5">{t.personal.childcareName}</label>
                    <input type="text" value={localData.childcareName} onChange={(e) => setLocalData(prev => ({ ...prev, childcareName: e.target.value }))} className="w-full px-4 py-2.5 bg-white border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-secondary-800 mb-1.5">{t.personal.childcareTaxId}</label>
                    <input type="text" value={localData.childcareTaxId} onChange={(e) => setLocalData(prev => ({ ...prev, childcareTaxId: e.target.value }))} className="w-full px-4 py-2.5 bg-white border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none shadow-sm" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-secondary-800 mb-1.5">{t.personal.childcareAddress}</label>
                    <input type="text" value={localData.childcareAddress} onChange={(e) => setLocalData(prev => ({ ...prev, childcareAddress: e.target.value }))} className="w-full px-4 py-2.5 bg-white border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none shadow-sm" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-secondary-800 mb-1.5">{t.personal.childcareAmount}</label>
                    <textarea value={localData.childcareAmount} onChange={(e) => setLocalData(prev => ({ ...prev, childcareAmount: e.target.value }))} className="w-full px-4 py-2.5 bg-white border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none shadow-sm h-24 resize-none" />
                  </div>
                </div>
                
                <div className="mt-6 pt-5 border-t border-primary-100">
                  <label className="block text-sm font-semibold text-primary-900 mb-2">{t.common.uploadDoc}</label>
                  <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2.5 px-4 rounded-lg transition-colors text-sm items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                    {t.common.selectFile}
                    <input type="file" className="hidden" onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) setLocalData(prev => ({ ...prev, childcareFile: file }));
                    }} accept=".pdf,.png,.jpg,.jpeg" />
                  </label>
                  {localData.childcareFile && <span className="ml-3 text-[13px] text-green-600 font-medium whitespace-nowrap">✓ {t.common.uploaded} {localData.childcareFile?.name || localData.childcareFile}</span>}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-semibold border-b pb-3 mb-5 border-secondary-200 text-secondary-800">{t.personal.bankInfo}</h3>
          
          <div className="flex flex-wrap gap-4 md:gap-6 items-center mb-4">
            <span className="block text-sm font-medium text-secondary-700">{t.personal.accountType}:</span>
            <label className="flex items-center gap-2 cursor-pointer bg-white px-4 py-2 border border-secondary-300 rounded-lg hover:border-primary-400 transition-colors shadow-sm">
              <input type="radio" name="accountType" value="Checking" checked={localData.accountType === 'Checking'} onChange={handleChange} className="w-4 h-4 text-primary-600 focus:ring-primary-500" />
              <span className="text-secondary-800 font-medium text-sm">{t.personal.checking}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer bg-white px-4 py-2 border border-secondary-300 rounded-lg hover:border-primary-400 transition-colors shadow-sm">
              <input type="radio" name="accountType" value="Savings" checked={localData.accountType === 'Savings'} onChange={handleChange} className="w-4 h-4 text-primary-600 focus:ring-primary-500" />
              <span className="text-secondary-800 font-medium text-sm">{t.personal.savings}</span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.routingNumber}</label>
              <input type="text" name="routingNumber" value={localData.routingNumber} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1.5 shadow-sm">{t.personal.accountNumber}</label>
              <input type="text" name="accountNumber" value={localData.accountNumber} onChange={handleChange} className="w-full px-4 py-3 bg-secondary-50 border border-secondary-300 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all shadow-sm" />
            </div>
            <div className="md:col-span-2 pt-2 border-t border-secondary-100">
              <label className="block text-sm font-semibold text-primary-900 mb-2">{t.personal.bankImageCheck}</label>
              <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2 px-4 rounded-lg transition-colors text-sm items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                {t.common.selectFile}
                <input type="file" className="hidden"                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setLocalData(prev => ({ ...prev, bankImageFile: file }));
                }} accept=".pdf,.png,.jpg,.jpeg" />
              </label>
              {localData.bankImageFile && <span className="ml-3 text-sm text-green-600 font-medium">✓ {t.common.uploaded} {localData.bankImageFile?.name || localData.bankImageFile}</span>}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-semibold border-b pb-3 mb-5 border-secondary-200 text-secondary-800">{t.personal.lastYearTax}</h3>
          <p className="text-secondary-500 text-sm mb-4">{t.personal.lastYearTaxDesc}</p>
          <div>
            <label className="cursor-pointer inline-flex bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2 px-4 rounded-lg transition-colors text-sm items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              {t.common.selectFile}
              <input type="file" className="hidden"              onChange={(e) => {
                const file = e.target.files[0];
                if (file) setLocalData(prev => ({ ...prev, lastYearTaxFile: file }));
              }} accept=".pdf,.png,.jpg,.jpeg" />
            </label>
            {localData.lastYearTaxFile && <span className="ml-3 text-sm text-green-600 font-medium">✓ {t.common.uploaded} {localData.lastYearTaxFile?.name || localData.lastYearTaxFile}</span>}
          </div>
        </section>

        <div className="pt-8 border-t border-secondary-200 flex justify-end">
          <button type="submit" className="bg-primary-600 hover:bg-primary-500 text-white font-semibold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-primary-500/30 transition-all flex items-center gap-2 text-lg transform hover:-translate-y-0.5">
            {t.common.continue}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </div>
      </form>
    </div>
  );
}
