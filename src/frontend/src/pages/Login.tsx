import { useNavigate } from "@tanstack/react-router";
import { BrainCircuit, Lock, Shield } from "lucide-react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Login() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) navigate({ to: "/dashboard" });
  }, [identity, navigate]);

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-gray-950 to-purple-900/10 pointer-events-none" />
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/30">
            <Shield size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">EduShield</h1>
          <p className="text-gray-400 mt-1 text-sm">
            AI Dropout Prediction &amp; Counseling
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <h2 className="text-xl font-semibold text-white mb-2">
            Welcome back
          </h2>
          <p className="text-gray-400 text-sm mb-8">
            Sign in with Internet Identity to access your dashboard.
          </p>
          <div className="space-y-3 mb-8">
            {(["Admin", "Faculty", "Counselor"] as const).map((role) => (
              <div
                key={role}
                className="flex items-center gap-3 px-4 py-3 bg-gray-800/50 rounded-xl border border-gray-700"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-900/50 flex items-center justify-center">
                  {role === "Admin" ? (
                    <Shield size={16} className="text-indigo-400" />
                  ) : role === "Faculty" ? (
                    <BrainCircuit size={16} className="text-indigo-400" />
                  ) : (
                    <Lock size={16} className="text-indigo-400" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{role}</div>
                  <div className="text-xs text-gray-400">
                    {role === "Admin"
                      ? "Full system access"
                      : role === "Faculty"
                        ? "View & predict students"
                        : "Manage counseling sessions"}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            data-ocid="auth.primary_button"
            onClick={() => login()}
            disabled={isLoggingIn}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2"
          >
            {isLoggingIn ? "Connecting..." : "Login with Internet Identity"}
          </button>
          <p className="text-center text-xs text-gray-500 mt-4">
            Secured by DFINITY Internet Computer
          </p>
        </div>
      </div>
    </div>
  );
}
