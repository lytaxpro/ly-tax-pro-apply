import React, { useState, useEffect } from 'react';
import { Search, User, FileText, Calendar, Image as ImageIcon, MapPin, CheckCircle } from 'lucide-react';
import { locales } from './locales';

export default function AdminDashboard() {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/api/clients')
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setClients(sorted);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const t = locales.zh; // Use Chinese bilingual interface for admin ease

  const filteredClients = clients.filter(c => {
    const name = (c.formData?.personal?.firstName || '') + ' ' + (c.formData?.personal?.lastName || '');
    return name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const translateKey = (section, key) => {
    if (t[section] && t[section][key] && typeof t[section][key] === 'string') {
      return t[section][key];
    }
    const overrides = {
      idFile: t.personal.uploadId,
      childcare: t.personal.childcareExpenses,
      bankImageFile: t.personal.bankImageCheck,
      lastYearTaxFile: t.personal.lastYearTax,
      form1099: t.income.form1099,
      bizExp: t.selfEmployed.bizExp,
      rented: t.california.rented
    };
    if (overrides[key]) return overrides[key];
    return key.replace(/([A-Z])/g, ' $1').trim().replace(/^./, str => str.toUpperCase());
  };

  const renderFieldValue = (val) => {
    if (typeof val === 'boolean') return val ? '是 (Yes)' : '否 (No)';
    if (!val) return '—';
    if (typeof val === 'string') {
      if (val === 'Single') return t.personal.single;
      if (val === 'Married') return t.personal.married;
      if (val === 'Checking') return t.personal.checking || 'Checking';
      if (val === 'Savings') return t.personal.savings || 'Savings';
      if (val.length > 50) return <span className="break-words">{val}</span>;
    }
    if (typeof val === 'object') return JSON.stringify(val);
    return String(val);
  };

  const renderSection = (sectionKey, title, dataObj, icon) => {
    if (!dataObj || Object.keys(dataObj).length === 0) return null;
    
    const validEntries = Object.entries(dataObj).filter(([_, val]) => val !== '' && val !== null && val !== undefined && (typeof val !== 'object' || Object.keys(val).length > 0));
    if (validEntries.length === 0) return null;

    return (
      <div className="bg-white p-6 rounded-2xl border border-secondary-200 shadow-sm mb-6 transition-shadow hover:shadow-md">
        <h3 className="text-lg font-bold text-secondary-900 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
          {icon} {title}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
          {validEntries.map(([key, val]) => (
            <div key={key} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <p className="text-[11px] font-semibold text-secondary-500 uppercase tracking-tight mb-1" style={{ whiteSpace: 'pre-wrap' }}>
                {translateKey(sectionKey, key)}
              </p>
              <p className="text-secondary-900 font-medium text-sm break-words">{renderFieldValue(val)}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen bg-slate-50">
      <div className="flex flex-col items-center">
        <svg className="animate-spin h-10 w-10 text-primary-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
        <p className="text-slate-500 font-medium tracking-wide">Connecting to local database...</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-slate-200 flex flex-col h-full shrink-0 z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="p-6 border-b border-slate-100 bg-white">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 mb-6 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center shadow-lg shadow-primary-500/30">
              <User className="w-4 h-4" />
            </div>
            LY Tax Admin
          </h1>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search clients..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:bg-white outline-none transition-all shadow-sm"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1 bg-slate-50/30">
          {filteredClients.map(client => {
            const fname = client.formData?.personal?.firstName || 'Unknown';
            const lname = client.formData?.personal?.lastName || 'Client';
            const dateObj = new Date(client.timestamp);
            const dateStr = dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
            const timeStr = dateObj.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
            const isSelected = selectedClient?.id === client.id;
            
            return (
              <button 
                key={client.id}
                onClick={() => setSelectedClient(client)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-200 flex flex-col gap-1.5 ${isSelected ? 'bg-primary-50 border-primary-200 shadow-sm border' : 'hover:bg-white bg-transparent border border-transparent hover:border-slate-200 hover:shadow-sm'}`}
              >
                <span className={`font-bold ${isSelected ? 'text-primary-900' : 'text-slate-700'} text-[15px] truncate`}>{fname} {lname}</span>
                <span className={`text-xs flex items-center gap-1.5 ${isSelected ? 'text-primary-600/80' : 'text-slate-400'}`}>
                  <Calendar className="w-3 h-3" /> {dateStr} at {timeStr}
                </span>
              </button>
            )
          })}
          {filteredClients.length === 0 && (
            <div className="text-center p-8 text-slate-400 text-sm flex flex-col items-center">
              <Search className="w-8 h-8 mb-3 opacity-20" />
              No matching clients found
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-slate-50/50 p-6 md:p-10 h-full relative">
        {selectedClient ? (
          <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight capitalize">
                  {selectedClient.formData?.personal?.firstName} {selectedClient.formData?.personal?.lastName}'s Return
                </h2>
                <div className="flex items-center gap-4 mt-3">
                  <span className="inline-flex items-center text-sm px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 font-medium">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    ID: {selectedClient.id || 'N/A'}
                  </span>
                  <span className="text-slate-500 text-sm flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 ml-1" /> Submitted {new Date(selectedClient.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Structured JSON Maps */}
            <div className="mb-10 space-y-6">
              {renderSection("personal", "个人信息 (Personal Info)", selectedClient.formData?.personal, <User className="w-5 h-5 text-blue-500" />)}
              {renderSection("income", "收入信息 (Income Details)", selectedClient.formData?.income, <FileText className="w-5 h-5 text-green-500" />)}
              {renderSection("expenses", "扣除与支出 (Expenses & Deductions)", selectedClient.formData?.expenses, <FileText className="w-5 h-5 text-red-500" />)}
              {renderSection("assets", "资产与海外账户 (Assets & Foreign Accounts)", selectedClient.formData?.assets, <MapPin className="w-5 h-5 text-purple-500" />)}
              {renderSection("selfEmployed", "自雇经营 (Schedule C)", selectedClient.formData?.selfEmployed, <CheckCircle className="w-5 h-5 text-orange-500" />)}
              {renderSection("california", "加州附加报税 (California State Tax)", selectedClient.formData?.california, <Calendar className="w-5 h-5 text-yellow-500" />)}
            </div>

            {/* Uploaded Documents Grid */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-secondary-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-3">
                <ImageIcon className="text-slate-500" /> Uploaded Documents & Electronic Signatures
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {/* Render Standard Uploads */}
                {selectedClient.uploadedFiles?.map((file, idx) => (
                  <a key={idx} href={`http://localhost:3000/api/uploads/${file.filename}`} target="_blank" rel="noreferrer" className="group block bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary-300 transition-all duration-300 overflow-hidden">
                    <div className="h-48 bg-slate-50 flex items-center justify-center p-3 relative overflow-hidden">
                      <div className="absolute inset-0 bg-slate-200/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        <span className="bg-white text-slate-700 font-semibold px-4 py-2 rounded-lg shadow-sm">Click to Enlarge</span>
                      </div>
                      <img src={`http://localhost:3000/api/uploads/${file.filename}`} alt="Proof Attachment" className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                      <div className="hidden flex-col items-center justify-center text-slate-400 absolute inset-0 bg-slate-50">
                        <FileText className="w-12 h-12 mb-2 opacity-50" />
                        <span className="text-xs px-4 text-center break-all font-mono">{file.filename}</span>
                      </div>
                    </div>
                    <div className="p-4 bg-white border-t border-slate-100 relative">
                      <p className="text-sm font-bold text-slate-800 truncate capitalize tracking-wide">{file.fieldname?.replace(/_/g, ' ')}</p>
                      <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">{file.filename.split('.').pop() || 'File'}</p>
                    </div>
                  </a>
                ))}

                {/* Render Signature */}
                {selectedClient.signatureFile && (
                  <a href={`http://localhost:3000/api/uploads/${selectedClient.signatureFile}`} target="_blank" rel="noreferrer" className="group block bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary-300 transition-all duration-300 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-3 z-10">
                       <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-blue-100 text-blue-700 border border-blue-200">
                        Digital Signature
                      </span>
                    </div>
                    <div className="h-48 bg-white flex items-center justify-center p-6 border-b border-dashed border-slate-200">
                      <img src={`http://localhost:3000/api/uploads/${selectedClient.signatureFile}`} alt="Signature" className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-100">
                      <p className="text-sm font-bold text-slate-800">E-Signed Form Authorization</p>
                      <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">PNG Image</p>
                    </div>
                  </a>
                )}
                
                {(!selectedClient.uploadedFiles || selectedClient.uploadedFiles.length === 0) && !selectedClient.signatureFile && (
                  <div className="col-span-full py-10 flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                     <ImageIcon className="w-10 h-10 mb-3 opacity-20" />
                     <p className="text-sm font-medium">No files or signatures attached</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400/80 animate-in fade-in duration-700">
            <div className="w-28 h-28 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full flex items-center justify-center mb-6">
              <User className="w-12 h-12 text-slate-300" />
            </div>
            <h2 className="text-2xl font-bold text-slate-600 tracking-tight">Select a client profile</h2>
            <p className="text-base mt-3 max-w-md text-center text-slate-500">Pick any client from the left sidebar to securely inspect their structured tax data and digitally signed forms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
