"use client";

import { createAdminUser } from "@/lib/action";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function SignUpPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const router = useRouter()

    const [isSubmitting, setIsSubmitting] = useState(false)

    async function handleSubmit(e: React.FormEvent) {
      e.preventDefault();

      if (password.length < 8) {
        return toast.error("Password length must be greater than 8 characters.")
      }

      setIsSubmitting(true)
        const { error, message } = await createAdminUser({ name: name.trim(), email: email.trim(), password }).finally(() => setIsSubmitting(false))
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
                  Sign up
                </h1>

                {/* Card */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="placeholder:text-xs mt-1 w-full px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                            placeholder="which one be u no know ur name... Nawa for you! Prove me wrong!"
                            required
                            disabled={isSubmitting}
                        />
                    </div>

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
                        className={`${isSubmitting && "cursor-not-allowed opacity-50"} w-full bg-black cursor-pointer text-white text-sm font-medium py-2.5 rounded-md hover:bg-gray-900 transition-colors`}
                        disabled={isSubmitting}
                    >
                      {isSubmitting ? "Creating admin user..." : "Sign up"}
                    </button>

                    <div className="text-sm text-gray-300 text-center">Already have an account? <Link className="text-blue-300" href="/sign-in">Sign in</Link></div>
                  </form>
                </div>
            </div>
        </div>
    );
}