import React, { useState } from 'react';
import LucideIcon from './LucideIcon';

interface CloudinaryUploadButtonProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function CloudinaryUploadButton({
  value,
  onChange,
  label = "Upload Image"
}: CloudinaryUploadButtonProps) {
  const [manualUrl, setManualUrl] = useState(value);
  const [isUploading, setIsUploading] = useState(false);

  // Cloudinary Upload Widget launcher
  const launchWidget = () => {
    if (!(window as any).cloudinary) {
      alert("Cloudinary library not loaded. Please use the direct URL input.");
      return;
    }

    try {
      setIsUploading(true);
      const widget = (window as any).cloudinary.createUploadWidget(
        {
          cloudName: 'demo', // default demo cloudName or lets allow configurables
          uploadPreset: 'unsigned_preset', // default unsigned layout
          sources: ['local', 'url', 'camera'],
          multiple: false,
          maxFiles: 1,
          clientAllowedFormats: ['png', 'jpg', 'jpeg', 'webp'],
        },
        (error: any, result: any) => {
          setIsUploading(false);
          if (!error && result && result.event === "success") {
            const secureUrl = result.info.secure_url;
            onChange(secureUrl);
            setManualUrl(secureUrl);
          }
        }
      );
      widget.open();
    } catch (err) {
      console.error(err);
      setIsUploading(false);
      alert("Cloudinary configuration missing. Please use direct URL fallback below.");
    }
  };

  const handleManualChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setManualUrl(val);
    onChange(val);
  };

  return (
    <div className="space-y-3 font-sans">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
        {value && (
          <span className="text-[10px] text-teal-600 bg-teal-50 px-2 py-0.5 rounded font-mono font-medium">
            URL Configured
          </span>
        )}
      </div>

      <div className="flex gap-3">
        {/* Cloudinary Widget Button */}
        <button
          type="button"
          onClick={launchWidget}
          disabled={isUploading}
          className="flex items-center gap-2 bg-[#1a365d] hover:bg-[#11243f] text-white text-xs font-semibold px-4 py-2.5 rounded-lg h-[40px] shadow-sm cursor-pointer disabled:opacity-50 transition-colors"
        >
          <LucideIcon name="UploadCloud" size={15} />
          {isUploading ? "Uploading..." : "Upload with Cloudinary"}
        </button>

        {/* Manual Fallback Input */}
        <div className="flex-grow">
          <input
            type="text"
            placeholder="Or paste external image URL directly..."
            value={manualUrl}
            onChange={handleManualChange}
            className="w-full h-[40px] border border-slate-200 rounded-lg text-xs px-3 focus:outline-none focus:ring-1 focus:ring-[#319795]"
          />
        </div>
      </div>

      {/* Image Preview Box */}
      {manualUrl ? (
        <div className="relative border border-dashed border-slate-200 rounded-xl p-2 bg-slate-50 flex items-center gap-4">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-200 shrink-0">
            <img 
              src={manualUrl} 
              alt="Preview" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
              onError={(e) => {
                // If invalid URL, display placeholder
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=400";
              }}
            />
          </div>
          <div className="text-xs space-y-1 overflow-hidden">
            <div className="font-semibold text-slate-800 truncate">Image Preview</div>
            <div className="text-slate-500 font-mono text-[9px] truncate">{manualUrl}</div>
            <button
              type="button"
              onClick={() => {
                setManualUrl('');
                onChange('');
              }}
              className="text-red-500 hover:text-red-700 text-[10px] font-bold block"
            >
              Clear Image
            </button>
          </div>
        </div>
      ) : (
        <div className="border border-dashed border-slate-200 rounded-xl p-4 text-center text-xs text-slate-400 bg-slate-50/50">
          No image configured yet. Use Cloudinary or paste a direct URL.
        </div>
      )}
    </div>
  );
}
