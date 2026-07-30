import { useState } from 'react';
import { uploadDocumentApi } from '../api/axios';
import UploadCard from '../components/upload/UploadCard';
import Card from '../components/ui/Card';
import { FileText, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const uploadTypes = [
  {
    icon: FileText,
    title: 'Resume / CV',
    desc: 'PDF or DOCX',
    color: 'from-violet-500/20 to-purple-500/20',
    iconColor: 'text-violet-400',
  },
  {
    icon: FileText,
    title: 'Certificates',
    desc: 'PDF, awards, diplomas',
    color: 'from-amber-500/20 to-orange-500/20',
    iconColor: 'text-amber-400',
  },
  {
    icon: FileText,
    title: 'Project Reports',
    desc: 'PDF, DOCX, images',
    color: 'from-primary-500/20 to-accent-500/20',
    iconColor: 'text-primary-400',
  },
  {
    icon: FileText,
    title: 'Internship Letters',
    desc: 'PDF, DOCX',
    color: 'from-emerald-500/20 to-teal-500/20',
    iconColor: 'text-emerald-400',
  },
];

export default function Upload() {
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleUpload = async (formData) => {
    setUploading(true);
    setStatus(null);
    try {
      const { data } = await uploadDocumentApi(formData);
      if (data.success) {
        setStatus({
          type: 'success',
          message: `"${data.data.title}" uploaded successfully! Categorized as ${data.data.category}.`,
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Upload failed. Please try again.',
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold gradient-text">Upload Documents</h1>
        <p className="text-gray-400 text-sm mt-1">
          Upload your academic and professional documents. AI will categorize them automatically.
        </p>
      </div>

      {/* Status notification */}
      {status && (
        <div
          className={`flex items-center gap-3 px-5 py-4 rounded-2xl animate-fade-in-down ${
            status.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300'
              : 'bg-red-500/10 border border-red-500/20 text-red-300'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle size={20} className="flex-shrink-0" />
          ) : (
            <AlertCircle size={20} className="flex-shrink-0" />
          )}
          <span className="text-sm">{status.message}</span>
        </div>
      )}

      {/* Upload area */}
      <UploadCard onUpload={handleUpload} uploading={uploading} />

      {/* Upload types info */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {uploadTypes.map((item, i) => {
          const Icon = item.icon;
          return (
            <Card key={i} className="p-5 text-center" glow>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto`}>
                <Icon size={22} className={item.iconColor} />
              </div>
              <h3 className="font-medium text-sm mt-3">{item.title}</h3>
              <p className="text-[11px] text-gray-500 mt-1">{item.desc}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
