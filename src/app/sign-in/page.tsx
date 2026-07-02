"use client";

import { signInAdminUser } from "@/lib/action";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()
    
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (password.length < 8) {
            return toast.error("Password length must be greater than 8 characters.")
        }

        setIsSubmitting(true)
        const { error, message } = await signInAdminUser({ email: email.trim(), password }).finally(() => setIsSubmitting(false))
        if (error) {
            return toast.error(message)
        } else {
            router.push("/")
            toast.success(message)
        }
    }
    
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                {/* Header */}
                <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">
                  Sign in
                </h1>

                {/* Card */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Email */}
                    <div>
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                            placeholder="you@example.com"
                            required
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                            placeholder="••••••••"
                            required
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`${isSubmitting && "opacity-50 cursor-not-allowed"} w-full bg-black text-white text-sm font-medium py-2.5 rounded-md hover:bg-gray-900 transition-colors`}
                    >
                        {isSubmitting ? "Signing in..." : "Sign in"}
                    </button>
                    
                    <div className="text-sm text-gray-300 text-center">
                      Don't have an account? <Link className="text-blue-300" href="/sign-up">Sign up</Link>
                    </div>
                  </form>
                </div>
            </div>
        </div>
    );
}