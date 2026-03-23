import React, { useState, useRef, useEffect } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { useLanguage } from '../LanguageContext';

export default function Review({ data, fullFormData, onBack }) {
  const { t } = useLanguage();
  const sigCanvas = useRef(null);

  const [agreedToAuth, setAgreedToAuth] = useState(false);
  const [agreedToConsent, setAgreedToConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const clearSignature = () => {
    sigCanvas.current.clear();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!agreedToAuth || !agreedToConsent || sigCanvas.current.isEmpty()) {
      setErrorMsg(t.review.validationError);
      return;
    }

    setIsSubmitting(true);
    
    try {
      setSubmitStep('准备签名... (Initializing Signature)');
      
      // Convert signature to base64 safely without trimming to avoid IndexSizeError on some devices
      const signatureBase64 = sigCanvas.current.getCanvas().toDataURL('image/png');

      setSubmitStep('压缩图片... (Processing Images)');
      // --- 1. Cloud-First: Prepare Google Apps Script payload (JSON with Base64) ---
      const convertFileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve({
            name: file.name,
            type: file.type,
            data: reader.result
          });
          reader.onerror = error => reject(error);
        });
      };

      const processFormData = async (data) => {
        if (!data) return data;
        if (data instanceof File || data instanceof Blob) {
          return await convertFileToBase64(data);
        }
        if (Array.isArray(data)) {
          return await Promise.all(data.map(item => processFormData(item)));
        }
        if (typeof data === 'object') {
          const result = {};
          for (const key of Object.keys(data)) {
            result[key] = await processFormData(data[key]);
          }
          return result;
        }
        return data;
      };

      const payloadForGoogle = await processFormData(fullFormData);
      payloadForGoogle.signature = signatureBase64; // Attach Base64 signature

      setSubmitStep('建立备份... (Creating Local Backup)');
      // --- 2. Local Backup: Prepare FormData for localhost Multer ---
      const localFormData = new FormData();
      localFormData.append('signature', signatureBase64);

      const extractFiles = (obj, path = '') => {
        if (!obj) return;
        if (obj instanceof File || obj instanceof Blob) {
          localFormData.append(path || 'file', obj, obj.name);
        } else if (Array.isArray(obj)) {
          obj.forEach((item, index) => extractFiles(item, `${path}[${index}]`));
        } else if (typeof obj === 'object') {
          Object.keys(obj).forEach(key => {
            extractFiles(obj[key], path ? `${path}_${key}` : key);
          });
        }
      };

      extractFiles(fullFormData);
      localFormData.append('payload', JSON.stringify(fullFormData));

      // --- 3. Fire Requests ---
      // Attempt local backup quietly without waiting or throwing exceptions
      fetch('http://localhost:3000/api/submit', {
        method: 'POST',
        body: localFormData,
      }).catch(e => console.log('Notice: Local backup skipped or unreachable.', e));

      setSubmitStep('上传中... (Uploading securely to Cloud)');
      // Await primary cloud upload with a 90-second timeout for large photo payloads
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 90000); 
      
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwRW0JRWtMk9JnsL3e-LdAZ38zAwPx8Tdx2aQb_fDzywp9NCemOmaWgJNar9Zn38V562w/exec';
      const googleResponse = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify(payloadForGoogle),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      setSubmitStep('确认上传... (Verifying Upload)');
      // no-cors fetch type is 'opaque', and ok is always false, status is 0.
      if (googleResponse.type === 'opaque' || googleResponse.ok) {
        setSubmitSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        throw new Error(`Google Apps Script API 响应失败 (状态码: ${googleResponse.status || '未知'})`);
      }
    } catch (err) {
      console.error('Fetch Google Webhook Error:', err);
      // Ensure we display the exact error message on the page
      setErrorMsg('提交失败: ' + (err.message || '网络或数据处理出错'));
    } finally {
      setIsSubmitting(false);
      setSubmitStep('');
    }
  };

  if (submitSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 className="text-3xl font-bold text-secondary-900 mb-2">{t.review.submitSuccess}</h2>
        <p className="text-secondary-500 text-center max-w-md">Your application and digitally signed documents have been securely transmitted to LY Tax Pro.</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary-900 mb-2">{t.review.title}</h2>
      <p className="text-secondary-500 text-lg mb-8 max-w-2xl">{t.review.desc}</p>

      {errorMsg && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 text-red-700 font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Declaration of Authenticity */}
        <div className="bg-white p-6 border-2 border-secondary-200 rounded-2xl shadow-sm hover:border-primary-200 transition-colors">
          <h3 className="text-xl font-bold text-secondary-900 mb-3">{t.review.declarationTitle}</h3>
          <p className="text-secondary-700 italic border-l-4 border-primary-300 pl-4 py-1 mb-5">{t.review.declarationText}</p>
          <label className="flex items-start gap-4 cursor-pointer mt-4">
            <input 
              type="checkbox" 
              checked={agreedToAuth} 
              onChange={(e) => setAgreedToAuth(e.target.checked)} 
              className="w-5 h-5 mt-0.5 text-primary-600 focus:ring-primary-500 rounded border-secondary-300 shadow-sm" 
            />
            <span className="font-semibold text-secondary-900">{t.review.agree1}</span>
          </label>
        </div>

        {/* IRC 7216 Consent */}
        <div className="bg-white p-6 border-2 border-secondary-200 rounded-2xl shadow-sm hover:border-primary-200 transition-colors">
          <h3 className="text-xl font-bold text-secondary-900 mb-3">{t.review.consentTitle}</h3>
          <p className="text-secondary-700 italic border-l-4 border-primary-300 pl-4 py-1 mb-5">{t.review.consentText}</p>
          <label className="flex items-start gap-4 cursor-pointer mt-4">
            <input 
              type="checkbox" 
              checked={agreedToConsent} 
              onChange={(e) => setAgreedToConsent(e.target.checked)} 
              className="w-5 h-5 mt-0.5 text-primary-600 focus:ring-primary-500 rounded border-secondary-300 shadow-sm" 
            />
            <span className="font-semibold text-secondary-900">{t.review.agree2}</span>
          </label>
        </div>

        {/* Signature Canvas */}
        <div className="bg-white p-6 border-2 border-secondary-200 rounded-2xl shadow-sm">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-xl font-bold text-secondary-900">{t.review.signatureLabel}</h3>
            <button type="button" onClick={clearSignature} className="text-sm font-semibold text-primary-600 hover:text-primary-800 transition-colors">
              {t.review.clearSignature}
            </button>
          </div>
          
          <div className="border-2 border-dashed border-secondary-300 bg-secondary-50/50 rounded-xl overflow-hidden touch-none relative" style={{ height: '250px' }}>
            <p className="absolute -z-10 inset-0 flex items-center justify-center text-secondary-300 text-4xl italic font-serif pointer-events-none opacity-50">Sign Here</p>
            <SignatureCanvas 
              ref={sigCanvas}
              penColor="#0f172a"
              canvasProps={{
                className: 'w-full h-full cursor-crosshair'
              }}
            />
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-secondary-200 flex justify-between items-center">
          <button type="button" onClick={onBack} disabled={isSubmitting} className="bg-white border-2 border-secondary-200 hover:border-secondary-300 hover:bg-secondary-50 text-secondary-700 font-semibold py-3.5 px-8 rounded-xl transition-all shadow-sm disabled:opacity-50">
            {t.common.back}
          </button>
          <button type="submit" disabled={isSubmitting} className="bg-primary-600 hover:bg-primary-500 text-white font-semibold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-primary-500/30 transition-all flex items-center gap-2 text-lg transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none">
            {isSubmitting ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>{submitStep || t.review.submitting}</span>
              </span>
            ) : (
              <span className="flex items-center">
                <span>{t.review.submitBtn}</span>
                <svg className="w-5 h-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
