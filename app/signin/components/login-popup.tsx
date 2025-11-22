"use client";

import { useState } from "react";
import { X, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/src/hooks/useAuth";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

interface LoginPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToAuth: () => void;
  onOpenResetPassword: () => void;
}

export default function LoginPopup({
  isOpen,
  onClose,
  onBackToAuth,
  onOpenResetPassword,
}: LoginPopupProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login({ email, password });
      // On success, close the popup
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6">
      <div
        className="relative flex h-[650px] w-full max-w-6xl  flex-col overflow-hidden rounded-2xl bg-white md:flex-row"
        style={{ width: "1100px", height: "600px" }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6 z-10 flex size-12 items-center justify-center rounded-full bg-black transition-colors hover:bg-gray-800"
        >
          <X className="size-6 text-white" />
        </button>

        <div className="flex h-full">
          {/* Left side image (hidden on mobile) */}
          <div
            className="hidden bg-[#e0622c] md:flex md:w-1/2"
            style={{ width: "500px", height: "1080px" }}
          >
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Side%20Sectio-rzgPdjeL2YIIpicnwmMidM8n3cwhD5.png"
              alt="Two women in cardigans"
              className="h-[650px] w-[600px] object-cover "
            />
          </div>

          {/* Right side form */}
          <div className="my-64 flex flex-1 flex-col justify-center px-5 py-6 sm:p-12">
            {/* Header */}
            <div className=" mb-2 flex flex-col items-start justify-between gap-4 sm:mb-2 sm:flex-row sm:items-center">
              <div>
                <h1 className="mb-0 text-xl font-bold text-black sm:mb-1 sm:text-2xl">
                  Sign In
                </h1>
                <p className="text-[12px] text-gray-500 sm:text-[12px]">
                  Enter email & password to get started
                </p>
              </div>
              {/* Updated Register button */}
              {/* <button
                onClick={onBackToAuth}
                className="mr-14 flex items-center justify-center bg-[#faf9f7] font-medium text-[#e0622c] transition-colors hover:bg-[#f5f5f0]"
                style={{
                  width: "100px",
                  height: "36px",
                  borderRadius: "100px",
                }}
              >
                Register
              </button> */}
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
                <AlertCircle className="size-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mb-1 space-y-2 sm:mb-2 sm:space-y-1"
            >
              {/* Email field */}
              <div>
                <label className="mb-1 block text-sm font-medium text-black">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-sm focus:ring-2 focus:ring-[#e0622c] sm:text-base"
                />
              </div>

              {/* Password field */}
              <div>
                <label className="mb-1 block text-sm font-medium text-black">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 pr-12 text-sm focus:ring-2 focus:ring-[#e0622c] sm:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="size-5" />
                    ) : (
                      <Eye className="size-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me and Forgot password */}
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className={`flex size-5 items-center justify-center rounded border-2 ${
                        rememberMe
                          ? "border-[#e0622c] bg-[#e0622c]"
                          : "border-gray-300 bg-white"
                      }`}
                    >
                      {rememberMe && (
                        <svg
                          className="size-3 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="ml-3 text-base text-black">Remember me</span>
                </label>
                <button
                  onClick={onOpenResetPassword}
                  className="text-base text-black hover:underline"
                >
                  Forgot your password?
                </button>
              </div>
            </form>

            {/* Sign In button */}
            <button
              type="submit"
              disabled={isLoading}
              onClick={handleSubmit}
              className="mb-2 w-full rounded-full bg-[#e0622c] py-1 text-sm font-medium text-white transition-colors hover:bg-[#d55a28] disabled:cursor-not-allowed disabled:opacity-50 sm:mb-4 sm:py-2 sm:text-base"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

            {/* OR divider */}
            <div className="mb-1 flex items-center sm:mb-4">
              <div className="h-px flex-1 bg-gray-300"></div>
              <span className="px-4 text-sm font-medium text-gray-400">OR</span>
              <div className="h-px flex-1 bg-gray-300"></div>
            </div>

            {/* Social login buttons */}
            <div className="mb-1 flex flex-col items-center space-y-1 sm:mb-3 sm:space-y-1">
              <button
                onClick={() => signIn("google")}
                className="flex h-[32px] w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white transition-colors hover:bg-gray-50 sm:h-[36px] sm:w-[536px]"
              >
                <svg className="size-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 6.16-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="text-[14px] font-medium text-black sm:text-[14px]">
                  Continue with Google
                </span>
              </button>

              <button
                onClick={() => signIn("facebook")}
                className="flex h-[32px] w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white transition-colors hover:bg-gray-50 sm:h-[36px] sm:w-[536px]"
              >
                <svg className="size-5" viewBox="0 0 24 24">
                  <path
                    fill="#1877f2"
                    d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                  />
                </svg>
                <span className="text-[14px] font-medium text-black sm:text-[14px]">
                  Continue with Facebook
                </span>
              </button>

              <button
                onClick={() => signIn("apple")}
                className="flex h-[32px] w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white transition-colors hover:bg-gray-50 sm:h-[36px] sm:w-[536px]"
              >
                <svg className="size-5" viewBox="0 0 24 24">
                  <path
                    fill="#000000"
                    d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                  />
                </svg>
                <span className="text-[14px] font-medium text-black sm:text-[14px]">
                  Continue with Apple
                </span>
              </button>
            </div>

            {/* Footer text */}
            <p className="mb-2 text-center text-[11px] leading-relaxed text-black sm:text-[11px]">
              By clicking Sign in, Continue with Google, Facebook, or Apple, you
              agree to <span className="underline">Terms of Use</span> and{" "}
              <span className="underline">Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
