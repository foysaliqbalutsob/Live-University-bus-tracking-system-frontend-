import React, { useState } from "react";
// import { uploadToImgBB } from "../utils/uploadToImgBB"; // আপনার ফাইলের পাথ অনুযায়ী অ্যাডজাস্ট করুন

const Complaint = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    busNo: "",
    subject: "",
    description: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  // Input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Image select handler
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Form Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg({ type: "", text: "" });

    try {
      let imageUrl = "";

      // ১. যদি ইউজার ছবি সিলেক্ট করে থাকে, তবে ImgBB-তে আপলোড হবে
      if (imageFile) {
        imageUrl = await uploadToImgBB(imageFile);
        if (!imageUrl) {
          setStatusMsg({ type: "error", text: "ছবি আপলোড হতে সমস্যা হয়েছে, কিন্তু অভিযোগ পাঠানো হচ্ছে..." });
        }
      }

      // ২. ব্যাকএন্ডে ডেটা পাঠানোর অবজেক্ট
      const payload = {
        ...formData,
        imageUrl: imageUrl || null, // ছবি না দিলে null হিসেবে যাবে
      };

      // ৩. ব্যাকএন্ড এপিআই-তে ডেটা পোস্ট করা
      const res = await fetch("http://localhost:3000/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        setStatusMsg({ type: "success", text: "আপনার অভিযোগ সফলভাবে জমা হয়েছে। ধন্যবাদ!" });
        // ফর্ম রিসেট
        setFormData({ name: "", email: "", busNo: "", subject: "", description: "" });
        setImageFile(null);
        setImagePreview(null);
      } else {
        setStatusMsg({ type: "error", text: result.message || "অভিযোগ জমা নেওয়া সম্ভব হয়নি।" });
      }
    } catch (error) {
      console.error(error);
      setStatusMsg({ type: "error", text: "সার্ভারে যোগাযোগ করা যাচ্ছে না।" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-rose-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-2xl w-full bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl z-10">
        <div className="mb-8 border-b border-white/10 pb-4">
          <span className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold uppercase tracking-wider">
            🚨 Feedback & Complaints
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-white mt-2">
            আপনার অভিযোগ জানান
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            বাস সেবা বা সিস্টেম সংক্রান্ত যেকোনো সমস্যা নিচে বিস্তারিত জানাত পারেন।
          </p>
        </div>

        {statusMsg.text && (
          <div
            className={`p-4 mb-6 rounded-xl text-xs font-semibold ${
              statusMsg.type === "success"
                ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                : "bg-rose-500/10 border border-rose-500/30 text-rose-400"
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* নাম */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                আপনার নাম (ঐচ্ছিক)
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="যেমন: রাফসান আহমেদ"
                className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-all"
              />
            </div>

            {/* ইমেইল / ফোন */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                ইমেইল / মোবাইল (যোগাযোগের জন্য)
              </label>
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* বাস নম্বর */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                বাসের আইডি / রুট নম্বর
              </label>
              <input
                type="text"
                name="busNo"
                value={formData.busNo}
                onChange={handleChange}
                placeholder="যেমন: Bus 02 (বড়মাঠ রুট)"
                className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-all"
              />
            </div>

            {/* বিষয় */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                অভিযোগের বিষয় <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="যেমন: বাসের লোকেশন আপডেট হচ্ছে না"
                className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-all"
              />
            </div>
          </div>

          {/* বিস্তারিত বিবরণ */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              অভিযোগের বিস্তারিত বিবরণ <span className="text-rose-400">*</span>
            </label>
            <textarea
              name="description"
              required
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="আপনার সমস্যাটি বিস্তারিত লিখুন..."
              className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-all resize-none"
            ></textarea>
          </div>

          {/* ছবি আপলোড সংক্রান্ত অপশন (ঐচ্ছিক) */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              প্রমাণ/ছবি সংযুক্ত করুন (ঐচ্ছিক)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-rose-500/20 file:text-rose-300 hover:file:bg-rose-500/30 file:cursor-pointer transition-all"
            />
            {imagePreview && (
              <div className="mt-3 relative w-24 h-24 rounded-xl border border-white/20 overflow-hidden">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* সাবমিট বাটন */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-rose-500/20 disabled:opacity-50 text-xs flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                প্রসেস করা হচ্ছে...
              </>
            ) : (
              "অভিযোগ জমা দিন"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Complaint;