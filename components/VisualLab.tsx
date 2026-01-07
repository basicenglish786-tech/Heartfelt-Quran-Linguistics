
import React, { useState, useRef, useEffect } from 'react';
import { Upload, Image as ImageIcon, X, Sparkles, Loader2, FileText, ChevronRight, RefreshCw, Camera, AlertCircle, Wand2, FileUp } from 'lucide-react';
import { analyzeImageAssignment } from '../services/geminiService';

const VisualLab: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [details, setDetails] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Persistence: Load state on mount
  useEffect(() => {
    const savedManuscript = localStorage.getItem('visual_lab_manuscript_v4');
    if (savedManuscript) {
      const { img, det } = JSON.parse(savedManuscript);
      setImage(img);
      setDetails(det);
    }
  }, []);

  // Persistence: Save state on change
  useEffect(() => {
    if (image || details) {
      localStorage.setItem('visual_lab_manuscript_v4', JSON.stringify({ img: image, det: details }));
    } else {
      localStorage.removeItem('visual_lab_manuscript_v4');
    }
  }, [image, details]);

  const processFile = (file: File) => {
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError("Please upload an image file (PNG, JPG, or WEBP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("The file is too large. Please upload an image smaller than 10MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadstart = () => setIsAnalyzing(true);
    reader.onloadend = () => {
      setImage(reader.result as string);
      setDetails(null);
      setIsAnalyzing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleGenerateDetails = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    try {
      const base64Data = image.split(',')[1];
      const mimeType = image.split(',')[0].split(':')[1].split(';')[0];
      const result = await analyzeImageAssignment(base64Data, mimeType);
      setDetails(result);
    } catch (error) {
      console.error(error);
      setDetails("Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearImage = () => {
    if (confirm("Permanently clear this analysis session?")) {
      setImage(null);
      setDetails(null);
      setUploadError(null);
      localStorage.removeItem('visual_lab_manuscript_v4');
    }
  };

  return (
    <div className="bg-white rounded-[3rem] border-2 border-slate-100 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Integrated Header */}
      <div className="p-8 border-b-2 border-slate-50 bg-white flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100">
            <ImageIcon size={24} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight">Manuscript Analysis Lab</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Sacred Linguistics Scanning Protocol</p>
          </div>
        </div>
        {image && !isAnalyzing && (
          <button 
            onClick={clearImage}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all border border-red-100"
          >
            <X size={14} /> Clear Analysis
          </button>
        )}
      </div>

      <div className="p-8 md:p-12">
        {!image ? (
          /* Empty State: Upload Prompt */
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="group cursor-pointer flex flex-col items-center"
            >
              <div className="w-24 h-24 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center text-emerald-600 mb-8 shadow-inner border-2 border-emerald-100 transition-all group-hover:scale-110 group-hover:bg-emerald-100 group-hover:border-emerald-200 duration-500">
                <FileUp size={40} className="group-hover:animate-bounce" />
              </div>
              <h4 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Upload Assignment Image</h4>
              <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mb-10">
                Drag or drop the image here
              </p>
              <button 
                className="bg-emerald-600 text-white px-12 py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95 flex items-center gap-3 border-2 border-emerald-500"
              >
                <Upload size={18} />
                Select Assignment Manuscript
              </button>
            </div>
            
            {uploadError && (
              <div className="mt-8 flex items-center gap-2 text-red-500 bg-red-50 px-6 py-3 rounded-2xl text-xs font-bold border-2 border-red-100 animate-in slide-in-from-top-2">
                <AlertCircle size={16} />
                <span>{uploadError}</span>
              </div>
            )}
            
            <p className="mt-8 text-[10px] text-slate-300 font-black uppercase tracking-[0.3em]">Supported: PNG, JPG, WEBP (Max 10MB)</p>
          </div>
        ) : (
          /* Active State: Analysis Panel */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Visual Preview */}
            <div className="space-y-6">
              <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-slate-50 shadow-2xl bg-slate-50 group">
                <img 
                  src={image} 
                  alt="Assignment Manuscript" 
                  className="w-full h-auto max-h-[600px] object-contain mx-auto" 
                />
                {!details && !isAnalyzing && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                    <button 
                      onClick={handleGenerateDetails}
                      className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 shadow-2xl hover:bg-emerald-50 hover:text-emerald-600 transition-all scale-100 hover:scale-110 active:scale-95 border-2 border-white"
                    >
                      <Sparkles size={18} className="text-emerald-500" />
                      Generate Linguistic Breakdown
                    </button>
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-emerald-600/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg border border-emerald-400">
                  Referenced Work
                </div>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center">Manuscript Scanning Protocol v4.0 Active</p>
            </div>

            {/* Analysis Details */}
            <div className="bg-slate-50 rounded-[2.5rem] border-2 border-slate-100 p-8 md:p-12 min-h-[400px] flex flex-col shadow-inner">
              {isAnalyzing ? (
                <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                  <div className="relative">
                    <div className="w-20 h-20 border-[6px] border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
                    <Wand2 className="absolute inset-0 m-auto text-emerald-600 animate-pulse" size={28} />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-black text-slate-800">Processing Visual Context...</p>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-2">Identifying Sarf and Nahw Patterns</p>
                  </div>
                </div>
              ) : details ? (
                <div className="space-y-8 animate-in fade-in duration-700">
                  <div className="flex items-center justify-between border-b-2 border-slate-200 pb-6">
                    <div className="flex items-center gap-3 text-emerald-600">
                      <FileText size={24} />
                      <h4 className="text-xl font-black tracking-tight text-slate-800">Linguistic Breakdown</h4>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[9px] font-black rounded-lg uppercase border border-emerald-200">AI Generated</span>
                  </div>

                  <div className="space-y-4">
                    {details.split('\n').filter(l => l.trim()).map((line, i) => (
                      <div key={i} className="flex gap-4 p-5 bg-white rounded-2xl border-2 border-slate-50 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="w-8 h-8 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0 shadow-inner group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500 border border-emerald-100">
                          <span className="text-xs font-black">{i + 1}</span>
                        </div>
                        <p className="text-slate-700 leading-relaxed font-bold text-lg arabic-font text-right w-full" dir="rtl">
                          {line}
                        </p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-8 flex justify-center">
                    <button 
                      onClick={handleGenerateDetails}
                      className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-600 transition-all"
                    >
                      <RefreshCw size={14} /> Refresh Analysis
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40 py-20">
                  <Wand2 size={48} className="text-slate-300 mb-4" />
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-loose">
                    Analysis Awaiting Command.<br />
                    Please click Generate Breakdown.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
    </div>
  );
};

export default VisualLab;
