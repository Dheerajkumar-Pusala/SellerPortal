import React, { useState, useRef } from "react";

export default function AIProductListing() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [generated, setGenerated] = useState(null);
  const [recording, setRecording] = useState(false);

  // మైక్రోఫోన్ స్ట్రీమ్‌ను ట్రాక్ చేయడానికి useRef ఉపయోగించాం
  const mediaStreamRef = useRef(null);

  const languages = [
    "English",
    "Hindi",
    "Gujarati",
    "Telugu",
    "Kannada",
    "Tamil",
    "Malayalam",
  ];

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + images.length > 8) {
      alert("Maximum 8 images allowed");
      return;
    }

    const updatedFiles = [...images, ...files];
    setImages(updatedFiles);

    // కొత్త ఫైల్స్ యాడ్ అయినప్పుడు మాత్రమే కొత్త ప్రివ్యూ యుఆర్‌ఎల్‌లను క్రియేట్ చేస్తున్నాం
    const updatedPreviews = updatedFiles.map((f) => URL.createObjectURL(f));
    setPreviews(updatedPreviews);
  };

  const removeImage = (index) => {
    // మెమరీ లీక్ అవ్వకుండా తొలగించే ఇమేజ్ యొక్క Object URLని క్లీన్ చేస్తున్నాం
    if (previews[index]) {
      URL.revokeObjectURL(previews[index]);
    }

    const updatedFiles = images.filter((_, i) => i !== index);
    const updatedPreviews = previews.filter((_, i) => i !== index);

    setImages(updatedFiles);
    setPreviews(updatedPreviews);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream; // స్ట్రీమ్‌ను స్టోర్ చేసాం
      setRecording(true);

      setTimeout(() => {
        setRecording(false);
        setDescription("Voice captured product description (demo)");
        
        // రికార్డింగ్ అయిపోయాక మైక్రోఫోన్‌ను పూర్తిగా ఆఫ్ చేస్తున్నాం
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((track) => track.stop());
          mediaStreamRef.current = null;
        }
      }, 3000);
    } catch (err) {
      alert("Mic permission denied or hardware error");
    }
  };

  const generateAI = () => {
    if (!description) {
      alert("Enter description first");
      return;
    }

    setGenerated({
      title: "Handcrafted Tribal Brass Artifact",
      tags: ["handmade", "tribal", "dokra", "brass"],
      price: "₹2,400 - ₹2,800",
      confidence: 87,
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-6 bg-[#FBF7F2] text-[#1E1612]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto items-start">
        
        {/* LEFT PANEL */}
        <div className="bg-white border border-[#F0E6D8] rounded-[24px] p-5 md:p-6 space-y-6 shadow-sm hover:shadow-md transition">
          
          {/* UPLOAD SECTION */}
          <div>
            <h3 className="text-xs font-bold text-[#4B5563] tracking-wider uppercase mb-3">
              Step 1 — Upload Product Images
            </h3>

            <label className="border-2 border-dashed border-[#F0E6D8] rounded-[24px] p-6 md:p-8 flex flex-col items-center justify-center cursor-pointer hover:border-[#D4A24C] hover:bg-[#FBF7F2]/50 transition">
              <div className="text-4xl mb-2">📤</div>
              <p className="text-sm text-[#1E1612] font-semibold">
                Drag & Drop or Click to Upload
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Max 8 images supported
              </p>
              <p className="text-xs text-[#D4A24C] mt-2 font-bold bg-[#D4A24C]/10 px-3 py-1 rounded-full">
                {images.length > 0 ? `${images.length} file(s) selected` : "No files chosen"}
              </p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            {/* PREVIEWS */}
            <div className="flex gap-3 flex-wrap mt-4">
              {previews.map((img, i) => (
                <div key={img} className="relative group">
                  <img
                    src={img}
                    alt="preview"
                    className="w-20 h-20 object-cover rounded-xl border border-[#F0E6D8] shadow-sm"
                  />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute -top-2 -right-2 bg-[#8B3A2A] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow hover:bg-[#6D2D22] transition font-bold"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* INPUT SECTION */}
          <div>
            <h3 className="text-xs font-bold text-[#4B5563] tracking-wider uppercase mb-2">
              Step 2 — Voice / Text Input
            </h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={startRecording}
                className={`px-4 py-2.5 border rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 border-[#8B3A2A] ${
                  recording 
                    ? "bg-[#8B3A2A] text-white animate-pulse" 
                    : "text-[#8B3A2A] bg-transparent hover:bg-[#8B3A2A]/5"
                }`}
              >
                <span>🎤</span> {recording ? "Recording..." : "Record Voice"}
              </button>

              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your product specs or materials..."
                className="border border-[#F0E6D8] w-full px-4 py-2.5 rounded-xl text-sm focus:border-[#D4A24C] focus:ring-2 focus:ring-[#D4A24C]/20 outline-none bg-white transition shadow-sm"
              />
            </div>
          </div>

          {/* LANGUAGE SECTION */}
          <div>
            <h3 className="text-xs font-bold text-[#4B5563] tracking-wider uppercase mb-2">
              Step 3 — Target Language
            </h3>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-3 py-1.5 border rounded-xl text-xs md:text-sm transition font-medium ${
                    selectedLanguage === lang
                      ? "bg-[#8B3A2A] text-white border-[#8B3A2A] shadow-sm"
                      : "text-[#4B5563] bg-white border-[#F0E6D8] hover:bg-[#FBF7F2]"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* GENERATE BUTTON */}
          <button
            onClick={generateAI}
            className="w-full bg-[#8B3A2A] text-white py-3 rounded-xl font-bold hover:bg-[#6D2D22] transition shadow-sm hover:shadow"
          >
            ✨ Generate AI Listing
          </button>

        </div>

        {/* RIGHT PANEL (PREVIEW) */}
        <div className="bg-white border border-[#F0E6D8] rounded-[24px] p-5 md:p-6 shadow-sm min-w-0">
          {!generated ? (
            <div className="text-center py-12 border-2 border-dashed border-[#F0E6D8]/60 rounded-[20px] bg-[#FBF7F2]/30">
              <span className="text-3xl block mb-2">🪄</span>
              <p className="text-sm text-gray-400 font-medium">
                AI Preview will appear here after generation.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#8B3A2A]" style={{ fontFamily: "Playfair Display" }}>
                  AI-Generated Listing
                </h2>
                <span className="text-xs font-mono font-bold bg-green-50 text-green-700 border border-green-200 px-2.5 py-0.5 rounded-full">
                  {generated.confidence}% Match
                </span>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Suggested Title</label>
                <p className="font-bold text-lg text-[#1E1612] tracking-tight">{generated.title}</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Recommended Tags</label>
                <div className="flex flex-wrap gap-1.5">
                  {generated.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-[#FBF7F2] border border-[#F0E6D8] px-2.5 py-1 rounded-lg text-[#8B3A2A] font-medium"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FBF7F2]/50 p-3 rounded-xl border border-[#F0E6D8]">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Est. Market Price</label>
                  <p className="text-[#1E1612] font-bold text-base mt-0.5">{generated.price}</p>
                </div>
                <div className="bg-[#FBF7F2]/50 p-3 rounded-xl border border-[#F0E6D8]">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Output Lang</label>
                  <p className="text-[#8B3A2A] font-bold text-base mt-0.5">{selectedLanguage}</p>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}