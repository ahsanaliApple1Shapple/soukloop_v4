"use client";

import type React from "react";
import { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import Image from "next/image";

interface NewPasswordPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToVerificationCode: () => void; // ✅ added
}

export default function NewPasswordPopup({
  isOpen,
  onClose,
  onBackToVerificationCode,
}: NewPasswordPopupProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === confirmPassword && password.length > 0) {
      // Handle password reset
      console.log("✅ Password reset successful");
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6">
      <div
        className="relative flex h-[650px] w-full max-w-6xl  flex-col overflow-hidden rounded-2xl bg-white md:flex-row"
        style={{ width: "1100px", height: "600px" }}
      >
        {" "}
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
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Side%20Sectio-rzgPdjeL2YIIpicnwmMidM8n3cwhD5.png"
              alt="Two women in cardigans"
              width={500}
              height={650}
              className="h-[650px] w-[500px] object-cover "
            />
          </div>

          {/* Right side form */}
          <div className="my-64 flex flex-1 flex-col justify-center px-2 py-6 sm:px-[0.5px] sm:py-12">
            {/* Header */}
            <div className="my-64 flex flex-1 flex-col justify-center px-5 py-6 sm:p-12">
              <div className="mb-8">
                <button
                  type="button"
                  onClick={onBackToVerificationCode}
                  className="mb-4 text-sm text-blue-600 hover:text-blue-800"
                >
                  ← Back to verification code
                </button>
                <h1 className="mb-0 text-xl font-bold text-black sm:mb-1 sm:text-2xl">
                  Reset your password
                </h1>
                <p className="text-[12px] text-gray-500 sm:text-[12px]">
                  Enter your new password.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Enter Password */}
                <div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-sm focus:ring-2 focus:ring-[#e0622c] sm:text-base"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="size-5" />
                      ) : (
                        <Eye className="size-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-sm focus:ring-2 focus:ring-[#e0622c] sm:text-base"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-5" />
                      ) : (
                        <Eye className="size-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Validation note */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>•</span>
                  <span>Please make sure both passwords are the same.</span>
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={onBackToVerificationCode}
                    className="rounded-full border border-gray-300 px-5 py-1 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 sm:px-8 sm:py-2"
                  >
                    ← Back
                  </button>

                  <button
                    type="submit"
                    className="rounded-full bg-[#e0622c] px-6 py-1 text-sm font-medium text-white transition-colors hover:bg-[#d55a28] sm:px-10 sm:py-2"
                  >
                    Save Password
                  </button>
                </div>
              </form>

              {/* OR divider */}
              <div className="my-8 flex items-center">
                <div className="h-px flex-1 bg-gray-300"></div>
                <span className="px-4 text-sm font-medium text-gray-400">
                  OR
                </span>
                <div className="h-px flex-1 bg-gray-300"></div>
              </div>

              {/* Social login buttons */}
              <div className="mb-1 flex flex-col items-center space-y-1 sm:mb-3 sm:space-y-1">
                <button className="flex h-[32px] w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white transition-colors hover:bg-gray-50 sm:h-[36px] sm:w-[536px]">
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

                <button className="flex h-[32px] w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white transition-colors hover:bg-gray-50 sm:h-[36px] sm:w-[536px]">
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

                <button className="flex h-[32px] w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white transition-colors hover:bg-gray-50 sm:h-[36px] sm:w-[536px]">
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
                By clicking Sign in, Continue with Google, Facebook, or Apple,
                you agree to <span className="underline">Terms of Use</span> and{" "}
                <span className="underline">Privacy Policy</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
