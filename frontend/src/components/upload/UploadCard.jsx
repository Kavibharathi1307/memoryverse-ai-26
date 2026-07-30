import { useState } from 'react';
import { Upload, File, X, Check, AlertCircle } from 'lucide-react';

export default function UploadCard({ onUpload, uploading }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');

  const allowedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg', 'image/png', 'image/gif', 'image/webp',
    'application/msword',
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const validateFile = (file) => {
    setError('');
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Please upload PDF, DOCX, or images.');
      return false;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File is too large. Maximum size is 10MB.');
      return false;
    }
    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && validateFile(file)) setSelectedFile(file);
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file && validateFile(file)) setSelectedFile(file);
  };

  const handleUpload = () => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);
      onUpload(formData);
      setSelectedFile(null);
      setError('');
    }
  };

  return (
    <div className="glass-card p-8 border border-white/[0.06]">
      <div
        className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
          dragActive
            ? 'border-primary-500 bg-primary-500/5'
            : selectedFile
              ? 'border-emerald-500/40 bg-emerald-500/5'
              : 'border-white/[0.08] hover:border-primary-500/30'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {!selectedFile ? (
          <>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mx-auto">
              <Upload size={28} className="text-primary-400" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Drop files here</h3>
            <p className="text-sm text-gray-400 mt-1">or click to browse from your computer</p>
            <p className="text-xs text-gray-500 mt-2">Supports PDF, DOCX, PNG, JPG, WEBP (max 10MB)</p>
            <input
              type="file"
              onChange={handleChange}
              accept=".pdf,.docx,.doc,.png,.jpg,.jpeg,.gif,.webp"
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mx-auto">
              <File size={28} className="text-emerald-400" />
            </div>
            <p className="mt-4 font-semibold text-[15px]">{selectedFile.name}</p>
            <p className="text-sm text-gray-400">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => { setSelectedFile(null); setError(''); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.10] transition-colors text-sm font-medium"
              >
                <X size={15} /> Remove
              </button>
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 transition-all text-sm font-medium shadow-lg shadow-primary-500/20 disabled:opacity-50"
              >
                {uploading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Check size={15} />
                )}
                {uploading ? 'Uploading...' : 'Upload File'}
              </button>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
          <AlertCircle size={16} />
          {error}
        </div>
      )}
    </div>
  );
}
