import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import { FaStar } from "react-icons/fa"; // 🌟 React Icons ইমপোর্ট

// Swiper CSS
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import useAxiosSecure from "../../Hooks/useAxiosSecure"; // আপনার পূর্বের পাথ অনুযায়ী ফিক্সড[cite: 3]

const ReviewSection = () => {
  const axiosSecure = useAxiosSecure();
  const [reviews, setReviews] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🌟 React State Form Handling[cite: 3]
  const [name, setName] = useState("");
  const [userType, setUserType] = useState("শিক্ষার্থী"); // শিক্ষক/কর্মকর্তা/কর্মচারী ট্র্যাকিং স্টেট
  const [dept, setDept] = useState("সিএসই (CSE)");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  // হাবিপ্রবি-র প্রধান প্রধান বিভাগ ও পদের তালিকা
  const departments = [
    "সিএসই (CSE)", "ইইই (EEE)", "ইসিই (ECE)", "মেকানিক্যাল (ME)", "বিবিএ (BBA)", 
    "এগ্রিকালচার (Ag)", "ডক্টর অব ভেটেরিনারি মেডিসিন (DVM)", "ফিশারিজ", "অন্যান্য বিভাগ"
  ];

  // MongoDB থেকে ডাটা ফেচ করা[cite: 3]
  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await axiosSecure.get("/api/reviews");
      setReviews(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // 🌟 React Form Submit Handler[cite: 3]
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    
    // রোল বা ডেজিগনেশন স্ট্রাকচার তৈরি (যেমন: "শিক্ষক - সিএসই (CSE)")
    const role = `${userType} - ${dept}`;
    const reviewData = { name, role, comment, rating };

    try {
      const response = await axiosSecure.post("/api/reviews", reviewData);

      if (response.data.success) {
        // ফর্ম স্টেট ক্লিয়ার[cite: 3]
        setName("");
        setUserType("শিক্ষার্থী");
        setDept("সিএসই (CSE)");
        setComment("");
        setRating(5);
        setIsOpen(false);
        
        // রিয়েল-টাইমে স্লাইডার আপডেট[cite: 3]
        fetchReviews();
      }
    } catch (error) {
      console.error("Error submitting review:", error);
    }
  };

  return (
    <section className="bg-slate-950 py-24 border-t border-slate-900/60 overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        
        {/* Previous Design Matched Header[cite: 3] */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-16">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500 drop-shadow-[0_0_12px_rgba(59,130,246,0.5)]">Testimonials</span>
            <h2 className="text-3xl font-black text-white md:text-4xl tracking-tight">
              ক্যাম্পাস কমিউনিটির অভিজ্ঞতা ও মতামত
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              UniTransit Live ট্র্যাকিং সিস্টেম নিয়ে হাবিপ্রবি-র শিক্ষক, শিক্ষার্থী ও কর্মকর্তাদের রিয়েল-টাইম লাইভ রিভিউ।
            </p>
          </div>
          
          {/* Neon Styled Button[cite: 3] */}
          <button 
            onClick={() => setIsOpen(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 font-bold text-sm text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98]"
          >
            ✍️ একটি রিভিউ লিখুন
          </button>
        </div>

        {/* Loader & Swiper UI[cite: 3] */}
        {loading ? (
          <div className="text-center py-12 text-slate-500 text-sm font-medium tracking-widest animate-pulse">
            LOADING LIVE FEEDBACKS...
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12 text-slate-600 text-sm font-medium">
            এখনো কোনো রিভিউ দেওয়া হয়নি। প্রথম রিভিউটি দিয়ে সাহায্য করুন!
          </div>
        ) : (
          <div className="w-full py-4 px-2">
            <Swiper
              modules={[Pagination, Autoplay, EffectCoverflow]}
              effect={"coverflow"}
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={"auto"}
              coverflowEffect={{
                rotate: 5,
                stretch: 0,
                depth: 100,
                modifier: 2.5,
                slideShadows: false,
              }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true, dynamicBullets: true }}
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 20 },
                768: { slidesPerView: 2, spaceBetween: 30 },
                1024: { slidesPerView: 3, spaceBetween: 40 },
              }}
              className="review-swiper pb-14"
            >
              {reviews.map((review) => (
                <SwiperSlide key={review._id} className="max-w-[420px]">
                  {/* 🛠️ ছোট ডিভাইসের ভিজিবিলিটি ঠিক করতে bg-slate-900/60 এবং backdrop-blur-sm করা হয়েছে */}
                  <div className="h-full rounded-3xl border border-slate-900/80 bg-slate-900/60 p-6 md:p-8 shadow-xl backdrop-blur-sm flex flex-col justify-between transition-all duration-300 hover:border-slate-800 hover:bg-slate-900/80">
                    
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-5xl text-blue-500/10 font-serif select-none">“</span>
                      {/* React Icons দিয়ে স্টার ম্যাপিং */}
                      <div className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <FaStar key={i} className="text-sm shadow-sm" />
                        ))}
                      </div>
                    </div>

                    <p className="text-slate-200 text-sm md:text-base leading-relaxed mb-6 flex-grow italic font-normal">
                      {review.comment}
                    </p>

                    <div className="flex items-center gap-4 border-t border-slate-900/60 pt-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-xs shadow-md shadow-blue-500/10">
                        {review.avatar}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white tracking-wide">{review.name}</h4>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">{review.role}</p>
                      </div>
                    </div>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>

      {/* 🌟 Luxury Neon Form Modal[cite: 3] */}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl border border-slate-900 bg-slate-900/95 p-6 md:p-8 shadow-2xl relative shadow-blue-500/5 max-h-[90vh] overflow-y-auto">
            
            {/* Close Button[cite: 3] */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 text-slate-500 hover:text-white transition-colors p-1"
            >
              ✕
            </button>

            <h3 className="text-xl font-black text-white tracking-tight mb-1">আপনার মতামত দিন</h3>
            <p className="text-xs text-slate-400 mb-6">আপনার মূল্যবান রিভিউটি সরাসরি ড্যাশবোর্ড স্লাইডারে যুক্ত হবে।</p>

            {/* Pure React Form[cite: 3] */}
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">আপনার নাম</label>
                <input 
                  type="text" 
                  required
                  placeholder="উদা: ড. মো: আরিফ"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-sm text-white focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/30 focus:outline-none transition-all placeholder:text-slate-600"
                />
              </div>

              {/* ডেজিগনেশন / টাইপ সিলেক্টর ড্রপডাউন */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">আপনার পদবী</label>
                  <select
                    value={userType}
                    onChange={(e) => setUserType(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-sm text-white focus:border-blue-500/80 focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="শিক্ষার্থী" className="bg-slate-900">শিক্ষার্থী</option>
                    <option value="শিক্ষক" className="bg-slate-900">শিক্ষক</option>
                    <option value="কর্মকর্তা" className="bg-slate-900">কর্মকর্তা</option>
                    <option value="কর্মচারী" className="bg-slate-900">কর্মচারী</option>
                  </select>
                </div>

                {/* ডিপার্টমেন্ট ড্রপডাউন */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">বিভাগ/শাখা</label>
                  <select
                    value={dept}
                    onChange={(e) => setDept(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-sm text-white focus:border-blue-500/80 focus:outline-none transition-all cursor-pointer"
                  >
                    {departments.map((d, index) => (
                      <option key={index} value={d} className="bg-slate-900">{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">রেটিং</label>
                <select 
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-sm text-white focus:border-blue-500/80 focus:outline-none transition-all cursor-pointer"
                >
                  <option value="5" className="bg-slate-900">⭐⭐⭐⭐⭐ (৫/৫)</option>
                  <option value="4" className="bg-slate-900">⭐⭐⭐⭐ (৪/৫)</option>
                  <option value="3" className="bg-slate-900">⭐⭐⭐ (৩/৫)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">আপনার মন্তব্য</label>
                <textarea 
                  required 
                  rows="3"
                  placeholder="আপনার রিয়েল-টাইম অভিজ্ঞতা এখানে লিখুন..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-sm text-white focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/30 focus:outline-none transition-all resize-none placeholder:text-slate-600"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-bold text-sm text-white shadow-lg shadow-blue-600/10 transition-all duration-300 hover:shadow-blue-600/20 hover:scale-[1.01]"
              >
                নিশ্চিত করুন 🚀
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Swiper Custom Dynamic Bullets Style[cite: 3] */}
      <style jsx global>{`
        .review-swiper .swiper-pagination-bullet { background: #334155 !important; opacity: 0.6; }
        .review-swiper .swiper-pagination-bullet-active {
          background: #3b82f6 !important; width: 22px !important; border-radius: 9999px !important; opacity: 1; box-shadow: 0 0 12px rgba(59, 130, 246, 0.6);
        }
      `}</style>
    </section>
  );
};

export default ReviewSection;