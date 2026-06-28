import { useState } from "react";
import { Link } from "react-router";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  return (
    <main className="flex min-h-screen flex-col bg-surface text-on-surface">
      <section className="flex flex-grow flex-col md:flex-row">
        <div className="relative hidden items-center justify-center overflow-hidden bg-mesh p-8 md:flex md:w-1/2 md:p-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          ></div>
          <div className="relative z-10 w-full max-w-lg">
            <div className="mb-8">
              <h1 className="mb-2 font-semibold text-on-primary">
                Join the Network
              </h1>
              <p className="text-base text-primary-fixed">
                The fastest way to navigate campus life. Real-time tracking,
                optimized routes, and university-wide transit intelligence.
              </p>
            </div>
            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
              <img
                className="absolute inset-0 h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgHk4n5NKJFrocBRmH34x_VZ7PKUWZd9StRFT1-a6YRAYsC4jCVVe_d6iwZaSZDtpPN03_ja6qhHElpFQ9jLRoXb5AF6K89s7dV4VrIwVP_syIxjMIRTgLz-QhBWllfWjRTfdeajRQbLQpf9wPV4-KDpeGd65l65vTdk7os4lyEPEfgDuoX7q4nirUBbSt6iQ9agrc3YjH5f1D7EeslZiHrvLi2ACBLvI2Opx7N08Lo6qtZmGMm2ZGjljExyZMqtxpESBwvtVSjkoJ"
                alt="University shuttle"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="relative z-20 flex items-center gap-2 text-on-primary">
                <span className="material-symbols-outlined text-4xl">
                  directions_bus
                </span>
                <span className="text-xl font-semibold">UniTransit Live</span>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <span className="material-symbols-outlined mb-2 text-on-primary">
                  schedule
                </span>
                <p className="font-semibold text-on-primary">Real-time ETA</p>
                <p className="text-sm text-primary-fixed">
                  Second-by-second updates
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <span className="material-symbols-outlined mb-2 text-on-primary">
                  map
                </span>
                <p className="font-semibold text-on-primary">Live Routes</p>
                <p className="text-sm text-primary-fixed">
                  Complete campus coverage
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="flex w-full items-center justify-center bg-surface p-6 md:w-1/2 md:p-12">
          <div className="w-full max-w-md space-y-6">
            <header className="space-y-2 text-center md:text-left">
              <div className="mb-4 flex justify-center md:hidden">
                <span className="text-xl font-bold text-primary">
                  UniTransit Live
                </span>
              </div>
              <h2 className="text-3xl font-semibold text-on-surface">
                Create your account
              </h2>
              <p className="text-secondary">
                Sign up with your university credentials to start tracking.
              </p>
            </header>

            <form
              className="space-y-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="space-y-2">
                <label
                  className="block font-semibold text-on-surface-variant"
                  htmlFor="full-name"
                >
                  Full Name
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">
                    person
                  </span>
                  <input
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest py-3 pl-10 pr-4 text-on-surface transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    id="full-name"
                    placeholder="Enter your full name"
                    type="text"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  className="block font-semibold text-on-surface-variant"
                  htmlFor="email"
                >
                  University Email
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">
                    mail
                  </span>
                  <input
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest py-3 pl-10 pr-4 text-on-surface transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    id="email"
                    placeholder="name@university.edu"
                    type="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  className="block font-semibold text-on-surface-variant"
                  htmlFor="student-id"
                >
                  Student ID
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">
                    badge
                  </span>
                  <input
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest py-3 pl-10 pr-4 text-on-surface transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    id="student-id"
                    placeholder="ID Number"
                    type="text"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  className="block font-semibold text-on-surface-variant"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">
                    lock
                  </span>
                  <input
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest py-3 pl-10 pr-12 text-on-surface transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    id="password"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary transition-colors hover:text-primary"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-2 py-2">
                <input
                  className="mt-1 h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary/20"
                  id="terms"
                  type="checkbox"
                  checked={agreed}
                  onChange={() => setAgreed((value) => !value)}
                />
                <label className="text-sm text-secondary" htmlFor="terms">
                  I agree to the{" "}
                  <a
                    className="text-primary transition-all hover:underline"
                    href="#"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    className="text-primary transition-all hover:underline"
                    href="#"
                  >
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>

              <button
                className="w-full rounded-lg bg-primary py-4 font-semibold text-on-primary shadow-md transition-all duration-200 hover:bg-red-700 hover:shadow-lg active:scale-[0.98]"
                type="submit"
              >
                Create Account
              </button>
            </form>

            <div className="pt-2 text-center">
              <p className="text-secondary">
                Already have an account?
                <Link
                  className="ml-1 font-semibold text-primary transition-all hover:underline"
                  to="/signin"
                >
                  Sign In
                </Link>
              </p>
            </div>

            <footer className="flex items-center justify-between border-t border-outline-variant pt-6 opacity-70">
              <span className="text-sm text-secondary">
                © 2024 UniTransit Live
              </span>
              <div className="flex gap-4">
                <span className="material-symbols-outlined cursor-pointer text-[20px] text-secondary transition-colors hover:text-primary">
                  help_outline
                </span>
                <span className="material-symbols-outlined cursor-pointer text-[20px] text-secondary transition-colors hover:text-primary">
                  language
                </span>
              </div>
            </footer>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Login;
