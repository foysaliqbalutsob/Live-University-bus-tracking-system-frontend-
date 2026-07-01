import { useState } from "react";
import { Link, useNavigate } from "react-router"; // 🌟 useNavigate ইম্পোর্ট করা হয়েছে
import { useForm } from "react-hook-form"; 
import { MdOutlineVisibility, MdOutlineVisibilityOff } from "react-icons/md";
import { FaSignInAlt } from "react-icons/fa";
import Swal from "sweetalert2"; // 🌟 SweetAlert2 ইম্পোর্ট করা হয়েছে
import useAuth from "../../../Hooks/useAuth";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // 🌟 রিডাইরেক্ট করার জন্য নেভিগেট হুক
  const { registerUser,
        googleSignIn,   // 🌟 অতিরিক্ত মেথড ১
    facebookSignIn,
        forgetPassword} = useAuth()

  // React Hook Form ইন্টিগ্রেশন
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  // 🌟 ফর্ম সাবমিট হ্যান্ডলার (SweetAlert ও Redirect যুক্ত করা হয়েছে)
  const onSubmit = (data) => {
    console.log("Sign In Data:", data);
    registerUser(data.email, data.password).then(result =>{
      console.log(result.user)

      // 🌟 সফলভাবে সাইন আপ হলে স্ক্রিনের মাঝে SweetAlert দেখাবে (Responsive)
      Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: "Welcome to UniTransit Live",
        showConfirmButton: false,
        timer: 1500,
        background: "#0f172a", // আপনার থিমের সাথে ম্যাচিং ডার্ক ব্যাকগ্রাউন্ড
        color: "#fff",
        iconColor: "#3b82f6",
        customClass: {
          popup: "rounded-3xl border border-slate-800 backdrop-blur-xl max-w-[90%] sm:max-w-md" // রেসপন্সিভ ক্লাস
        }
      });

      // 🌟 ১.৫ সেকেন্ড (১৫০০ মিলি-সেকেন্ড) পর হোম পেজে রিডাইরেক্ট
      setTimeout(() => {
        navigate("/");
      }, 1500);

    }).catch(error =>{
      console.log(error)
      // কোনো এরর হলে ইউজারকে অ্যালার্ট দেখাবে
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.message || "Something went wrong!",
        background: "#0f172a",
        color: "#fff",
        confirmButtonColor: "#3b82f6",
        customClass: {
          popup: "rounded-3xl border border-slate-800"
        }
      });
    })
  };

  // 🌟 গুগল সাইন-আপ হ্যান্ডলার
  const handleGoogleSignUp = () => {
    googleSignIn()
      .then((result) => {
        console.log("Google User:", result.user);
        Swal.fire({
          icon: "success",
          title: "Registration Successful!",
          text: "Welcome to UniTransit Live via Google",
          showConfirmButton: false,
          timer: 1500,
          background: "#0f172a",
          color: "#fff",
          iconColor: "#3b82f6",
          customClass: {
            popup: "rounded-3xl border border-slate-800 backdrop-blur-xl max-w-[90%] sm:max-w-md"
          }
        });
        setTimeout(() => navigate("/"), 1500);
      })
      .catch((error) => {
        console.error(error);
        Swal.fire({
          icon: "error",
          title: "Google Sign Up Failed",
          text: error.message,
          background: "#0f172a",
          color: "#fff",
          confirmButtonColor: "#3b82f6"
        });
      });
  };

  // 🌟 ফেসবুক সাইন-আপ হ্যান্ডলার
  const handleFacebookSignUp = () => {
    facebookSignIn()
      .then((result) => {
        console.log("Facebook User:", result.user);
        Swal.fire({
          icon: "success",
          title: "Registration Successful!",
          text: "Welcome to UniTransit Live via Facebook",
          showConfirmButton: false,
          timer: 1500,
          background: "#0f172a",
          color: "#fff",
          iconColor: "#3b82f6",
          customClass: {
            popup: "rounded-3xl border border-slate-800 backdrop-blur-xl max-w-[90%] sm:max-w-md"
          }
        });
        setTimeout(() => navigate("/"), 1500);
      })
      .catch((error) => {
        console.error(error);
        Swal.fire({
          icon: "error",
          title: "Facebook Sign Up Failed",
          text: error.message,
          background: "#0f172a",
          color: "#fff",
          confirmButtonColor: "#3b82f6"
        });
      });
  };

  // ফরগট পাসওয়ার্ড হ্যান্ডলার লজিক
  const handleForgetPassword = (e) => {
    e.preventDefault();
    const emailValue = getValues("email"); 

    if (!emailValue) {
      // এখানেও সুন্দর এলার্ট ব্যবহার করতে পারেন
      Swal.fire({
        icon: "warning",
        title: "ইমেইল প্রয়োজন",
        text: "দয়া করে প্রথমে আপনার ইউনিভার্সিটি ইমেইলটি লিখুন!",
        background: "#0f172a",
        color: "#fff",
        confirmButtonColor: "#3b82f6"
      });
      return;
    }

    forgetPassword(emailValue)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "লিঙ্ক পাঠানো হয়েছে",
          text: "পাসওয়ার্ড রিসেট লিঙ্ক আপনার ইমেইলে পাঠানো হয়েছে!",
          background: "#0f172a",
          color: "#fff",
          confirmButtonColor: "#3b82f6"
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <main className="flex min-h-screen bg-slate-950 text-white font-sans relative overflow-hidden selection:bg-blue-500/30">
      {/* Background Futuristic Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none"></div>

      <section className="flex min-h-screen flex-grow items-stretch relative z-10">
        {/* ─── LEFT PANEL (Large Devices) ─── */}
        <div className="relative hidden items-center justify-center p-12 lg:flex lg:w-1/2 bg-slate-900/20 border-r border-slate-900/60 backdrop-blur-3xl">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>

          <div className="relative z-20 max-w-lg text-center space-y-8">
            <div className="inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full text-white shadow-[0_0_50px_rgba(59,130,246,0.3)] animate-pulse"></div>

            <div className="space-y-3">
              <h1 className="text-5xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                UniTransit{" "}
                <span className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                  Live
                </span>
              </h1>
              <p className="text-slate-400 text-base leading-relaxed max-w-md mx-auto">
                ক্যাম্পাস কমিউনিটির জন্য ইন্টেলিজেন্ট রিয়েল-টাইম ট্র্যাকিং
                সিস্টেম। নিখুঁত লাইভ লোকেশন ও এআই ইটিএ (ETA) এর মাধ্যমে আপনার
                সময় বাঁচান।
              </p>
            </div>

            <div className="relative mt-6 overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/40 p-3 shadow-2xl group">
              <div className="absolute top-4 left-4 flex gap-1.5 z-30">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              </div>
              <img
                className="h-64 w-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.03] opacity-80 group-hover:opacity-100"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMxJUfCVwXHAxgbF0t5T5jkbrGAsQvts9vCj71CXfSOIaNWognp4-YaYtzATyyDes4VCGFU7a41OnrZ7RR7LM9sK-r8b3ZT7DB9ehXK9cSB4jZwrBdBb4ferL2XQ_emXoH2r2RyUnrLQyRiZQqgfu0ZodMvQmiQtMdDfY_q3jPzQxMgR1pam2YR2JJzm3FZ-2jjR2-1icTAO1ktXYue2xgVDkA4sxs6vECLkQh_a7wCR-HyBIZa-IP1EDOfw-LDzwtfMsj0bErY_8S"
                alt="Campus shuttle map tracking mockup"
              />
            </div>
          </div>
        </div>

        {/* ─── RIGHT PANEL: FORM ─── */}
        <div className="relative flex w-full items-center justify-center p-6 lg:w-1/2 lg:p-12">
          <div className="absolute left-8 top-8 lg:hidden flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>
            <span className="text-lg font-black tracking-wider text-white">
              UniTransit <span className="text-blue-500">Live</span>
            </span>
          </div>

          <div className="w-full max-w-[420px] bg-slate-900/30 border border-slate-800/60 rounded-3xl p-8 backdrop-blur-xl shadow-2xl space-y-6">
         <div className="space-y-1.5">
              {/* 🌟 নতুন অ্যাকাউন্ট তৈরির উপযোগী টেক্সট */}
              <h2 className="text-3xl font-black tracking-tight text-white">
                নতুন অ্যাকাউন্ট তৈরি করুন
              </h2>
              <p className="text-sm text-slate-400 font-medium">
                UniTransit এ যোগ দিতে আপনার তথ্য দিয়ে রেজিস্ট্রেশন সম্পূর্ণ করুন।
              </p>
            </div>

            {/* handleSubmit যুক্ত করা ফর্ম */}
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              {/* University Email Box */}
              <div className="space-y-2">
                <label
                  className="block text-xs font-bold uppercase tracking-wider text-slate-400"
                  htmlFor="email"
                >
                  University Email
                </label>
                <div className="relative group">
                  <input
                    className={`w-full rounded-xl border bg-slate-950/50 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 ${
                      errors.email
                        ? "border-rose-500/50 focus:border-rose-500"
                        : "border-slate-800 focus:border-blue-500/60"
                    }`}
                    id="email"
                    placeholder="yourname@university.edu"
                    type="email"
                    {...register("email", {
                      required: "ইমেইল দেওয়া বাধ্যতামূলক",
                      pattern: {
                        value:
                          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                        message: "সঠিক ইউনিভার্সিটি ইমেইল ফরম্যাট ব্যবহার করুন",
                      },
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-rose-400 font-medium pl-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Box */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    className="block text-xs font-bold uppercase tracking-wider text-slate-400"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <button
                    onClick={handleForgetPassword}
                    className="text-xs font-bold text-blue-500/90 transition-all hover:text-blue-400 hover:underline bg-transparent border-none cursor-pointer"
                    type="button"
                  >
                    Forgot Password?
                  </button>
                </div>

                <div className="relative group">
                  <input
                    className={`w-full rounded-xl border bg-slate-950/50 py-3.5 pl-11 pr-12 text-sm text-white outline-none transition-all placeholder:text-slate-600 ${
                      errors.password
                        ? "border-rose-500/50 focus:border-rose-500"
                        : "border-slate-800 focus:border-blue-500/60"
                    }`}
                    id="password"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                    {...register("password", {
                      required: "পাসওয়ার্ড দেওয়া বাধ্যতামূলক",
                      minLength: {
                        value: 6,
                        message:
                          "পাসওয়ার্ড অবশ্যই কমপক্ষে ৬ ক্যারেক্টারের হতে হবে",
                      },
                      pattern: {
                        value: /^(?=.*[a-z])(?=.*[@$!%*?&])/,
                        message:
                          "পাসওয়ার্ডে অন্তত একটি ছোট হাতের অক্ষর (a-z) এবং একটি স্পেশাল ক্যারেক্টার (@, $, !, %, *, ?, &) থাকতে হবে",
                      },
                    })}
                  />

                  {/* আইকন বাটন */}
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-white flex items-center justify-center p-1 text-[22px]"
                  >
                    {showPassword ? (
                      <MdOutlineVisibilityOff />
                    ) : (
                      <MdOutlineVisibility />
                    )}
                  </button>
                </div>

                {/* ডাইনামিক এরর মেসেজ */}
                {errors.password && (
                  <p className="text-xs text-rose-400 font-medium pl-1 mt-1 leading-relaxed max-w-[380px]">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Keep Me Signed In Options */}
              <div className="flex items-center space-x-2.5 pt-1">
                <input
                  className="h-4 w-4 rounded-md border-slate-800 bg-slate-950 text-blue-600 focus:ring-blue-500/20 focus:ring-offset-0 cursor-pointer accent-blue-600"
                  id="rememberMe"
                  type="checkbox"
                  {...register("rememberMe")}
                />
                <label
                  className="text-xs font-semibold text-slate-400 cursor-pointer select-none"
                  htmlFor="rememberMe"
                >
                  Keep me signed in
                </label>
              </div>

              {/* Sign In Button */}
              <button
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-bold text-sm uppercase tracking-wider text-white shadow-lg shadow-blue-500/10 transition-all duration-300 hover:shadow-blue-500/30 hover:scale-[1.01] active:scale-[0.99]"
                type="submit"
              >
                <span className="flex  justify-between gap-3 items-center ">
                  Sign Up <FaSignInAlt />
                </span>
                <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-1"></span>
              </button>
            </form>

            {/* High-Tech Divider */}
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-slate-900"></div>
              <span className="mx-4 flex-shrink text-[10px] uppercase font-black tracking-[0.2em] text-slate-600">
                OR INTERCONNECT
              </span>
              <div className="flex-grow border-t border-slate-900"></div>
            </div>

            {/* Google */}
            <button onClick={handleGoogleSignUp}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#BC0010] py-3.5 font-bold text-sm uppercase tracking-wider text-white shadow-lg shadow-blue-500/10 transition-all duration-300 hover:shadow-blue-500/30 hover:scale-[1.01] active:scale-[0.99]">
              <svg
                aria-label="Google logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <g>
                  <path d="m0 0H512V512H0" fill="#fff"></path>
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  ></path>
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  ></path>
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  ></path>
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  ></path>
                </g>
              </svg>
              Login with Google
            </button>

            {/* Facebook */}
            <button onClick={handleFacebookSignUp}
             className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-bold text-sm uppercase tracking-wider text-white shadow-lg shadow-blue-500/10 transition-all duration-300 hover:shadow-blue-500/30 hover:scale-[1.01] active:scale-[0.99]">
              <svg
                aria-label="Facebook logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
              >
                <path
                  fill="white"
                  d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"
                ></path>
              </svg>
              Login with Facebook
            </button>

            {/* Register redirection */}
            <div className="pt-2 text-center">
              <p className="text-xs font-medium text-slate-500">
                Don't have an account?
                <Link
                  className="ml-1.5 font-bold text-blue-500 transition-all hover:text-blue-400 hover:underline"
                  to="/login"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SignUp;