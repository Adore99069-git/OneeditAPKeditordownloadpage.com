import { useState, useRef, useEffect } from 'react';
import { Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function AdminPanel() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [apkInfo, setApkInfo] = useState<{exists: boolean, size?: number, modified?: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchApkInfo();
  }, []);

  const fetchApkInfo = async () => {
    try {
      const res = await fetch('/api/apk-info');
      if (res.ok) {
        const data = await res.json();
        setApkInfo(data);
      }
    } catch (e) {
      console.error('Failed to fetch APK info', e);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setStatus('idle');
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setStatus('uploading');
    const formData = new FormData();
    formData.append('apk', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        fetchApkInfo();
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Upload failed');
      }
    } catch (e) {
      setStatus('error');
      setErrorMessage('Network error occurred during upload');
    }
  };

  return (
    <div className="flex-grow flex flex-col px-6 md:px-16 justify-center py-16 md:py-12">
      <div className="max-w-2xl w-full mx-auto">
        <h1 className="text-4xl font-light mb-2">Admin Dashboard</h1>
        <p className="font-sans text-white/40 mb-12">Upload and manage the One Edit APK release.</p>

        <div className="bg-white/5 border border-white/10 p-8">
          <h2 className="text-xl font-light italic text-[#c5a059] mb-6">Current Release</h2>
          {apkInfo ? (
            <div className="font-sans text-sm text-white/70 mb-8 space-y-2">
              {apkInfo.exists ? (
                <>
                  <p>Status: <span className="text-green-400">Available</span></p>
                  <p>Size: {(apkInfo.size! / (1024 * 1024)).toFixed(2)} MB</p>
                  <p>Last Modified: {new Date(apkInfo.modified!).toLocaleString()}</p>
                </>
              ) : (
                <p className="text-yellow-400">No APK is currently uploaded.</p>
              )}
            </div>
          ) : (
            <div className="font-sans text-sm text-white/40 mb-8">Loading info...</div>
          )}

          <h2 className="text-xl font-light italic text-[#c5a059] mb-6">Upload New APK</h2>
          
          <div className="font-sans space-y-6">
            <div 
              className={`border-2 border-dashed ${file ? 'border-[#c5a059] bg-[#c5a059]/5' : 'border-white/20'} p-8 text-center cursor-pointer transition-colors hover:border-white/40`}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".apk"
                className="hidden" 
              />
              <Upload className={`mx-auto mb-4 ${file ? 'text-[#c5a059]' : 'text-white/40'}`} size={32} />
              {file ? (
                <p className="text-[#c5a059] font-medium">{file.name}</p>
              ) : (
                <p className="text-white/40">Click to select an APK file</p>
              )}
            </div>

            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 p-3">
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            {status === 'success' && (
              <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 p-3">
                <CheckCircle2 size={16} />
                <span>APK uploaded successfully and is now live.</span>
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={!file || status === 'uploading'}
              className="w-full bg-[#c5a059] text-[#0a0a0a] py-3 uppercase tracking-[0.2em] text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:bg-white transition-colors"
            >
              {status === 'uploading' && <Loader2 size={16} className="animate-spin" />}
              {status === 'uploading' ? 'Uploading...' : 'Publish Release'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
