import { useState } from "react";
import { Link } from "react-router";

const Signin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <main className="flex min-h-screen flex-col bg-background text-on-background">
      <section className="flex min-h-screen flex-grow items-stretch">
        <div className="relative hidden items-center justify-center overflow-hidden bg-primary-container p-8 lg:flex lg:w-1/2">
          <div
            className="absolute inset-0 z-0 bg-cover bg-center opacity-40 mix-blend-overlay"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDKOQ5Hl0Kd-VcmVpf_F5ok8CNwTfN91wH3-yaRUxBLDVZF-SSd6HsdEWFmmaBcpKaAs3ZXq7XgHxFooQtHRGLiI36sPYY3IYJPVHe8dBgjz7XiOwH0Zs8naZHJsSjVFC4K5-hnxuMxnfSSlYTS8wzfgBO9sCzlQbvuNI5wzCsw4TR42XE-u6u_uthkMWC8vITnxPdyCYezwkH-uhl8BsBBPGEpSmbGimgOYHd9J-BQC-u7zYIaRPOubI_r_aS29Viawv6bpYzYnOWa')",
            }}
          ></div>
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/80 to-transparent"></div>
          <div className="relative z-20 max-w-xl px-6 text-center">
            <div className="mb-6">
              <span
                className="material-symbols-outlined text-[80px] text-on-primary-container"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                directions_bus
              </span>
            </div>
            <h1 className="mb-4 text-4xl font-semibold text-on-primary-container">
              UniTransit Live
            </h1>
            <p className="text-lg text-on-primary-container/90">
              Real-time tracking for the university community. Stay ahead of
              your schedule with live bus locations and accurate ETAs.
            </p>
            <div className="mt-10 overflow-hidden rounded-xl border-4 border-white/20 shadow-2xl">
              <img
                className="h-64 w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMxJUfCVwXHAxgbF0t5T5jkbrGAsQvts9vCj71CXfSOIaNWognp4-YaYtzATyyDes4VCGFU7a41OnrZ7RR7LM9sK-r8b3ZT7DB9ehXK9cSB4jZwrBdBb4ferL2XQ_emXoH2r2RyUnrLQyRiZQqgfu0ZodMvQmiQtMdDfY_q3jPzQxMgR1pam2YR2JJzm3FZ-2jjR2-1icTAO1ktXYue2xgVDkA4sxs6vECLkQh_a7wCR-HyBIZa-IP1EDOfw-LDzwtfMsj0bErY_8S"
                alt="Campus shuttle"
              />
            </div>
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center bg-surface p-6 lg:w-1/2 lg:p-12">
          <div className="absolute left-8 top-8 lg:hidden">
            <span className="text-xl font-bold text-primary">
              UniTransit Live
            </span>
          </div>
          <div className="w-full max-w-[440px] space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold text-on-surface">
                Welcome back
              </h2>
              <p className="text-secondary">
                Sign in to track your route in real-time.
              </p>
            </div>

            <form
              className="space-y-4"
              onSubmit={(event) => event.preventDefault()}
            >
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
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-low py-3 pl-11 pr-4 text-on-surface outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                    id="email"
                    placeholder="yourname@university.edu"
                    type="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    className="block font-semibold text-on-surface-variant"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="font-semibold text-primary transition-all hover:underline"
                    href="#"
                  >
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary">
                    lock
                  </span>
                  <input
                    className="w-full rounded-lg border border-outline-variant bg-surface-container-low py-3 pl-11 pr-4 text-on-surface outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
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

              <div className="flex items-center space-x-2">
                <input
                  className="h-4 w-4 rounded border-outline text-primary focus:ring-primary"
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe((value) => !value)}
                />
                <label
                  className="text-sm text-on-surface-variant"
                  htmlFor="remember"
                >
                  Keep me signed in
                </label>
              </div>

              <button
                className="w-full rounded-lg bg-primary py-4 font-semibold uppercase tracking-wide text-on-primary shadow-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                type="submit"
              >
                Sign In
              </button>
            </form>

            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-outline-variant"></div>
              <span className="mx-4 flex-shrink text-sm uppercase tracking-widest text-secondary">
                or
              </span>
              <div className="flex-grow border-t border-outline-variant"></div>
            </div>

            <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-outline-variant bg-surface-container py-3 font-semibold text-on-surface transition-colors hover:bg-surface-container-high">
              <span
                className="material-symbols-outlined text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                account_balance
              </span>
              Sign in with University SSO
            </button>

            <div className="pt-2 text-center">
              <p className="text-secondary">
                Don&apos;t have an account?
                <Link
                  className="ml-1 font-semibold text-primary transition-all hover:underline"
                  to="/login"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-outline-variant bg-surface px-6 py-6 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 md:flex-row">
          <span className="text-sm text-on-surface-variant">
            © 2024 UniTransit Live. All rights reserved.
          </span>
          <div className="flex gap-4">
            <a
              className="text-sm text-on-surface-variant transition-colors hover:text-primary"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="text-sm text-on-surface-variant transition-colors hover:text-primary"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="text-sm text-on-surface-variant transition-colors hover:text-primary"
              href="#"
            >
              Support
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Signin;
