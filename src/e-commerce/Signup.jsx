import { useState } from "react";

export default function Signup({ onClose, onSwitchToLogin, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    // Mock signup - replace with actual API call
    onLoginSuccess({
      user: email,
      role: "user"
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-[420px] h-[500px] md:w-[800px] md:h-[600px] lg:w-[900px] lg:h-[650px] 
              bg-gradient-to-r from-sky-700 via-sky-500 to-sky-300
              flex overflow-hidden shadow-2xl">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-white hover:text-gray-200 text-2xl font-bold"
        >
          ×
        </button>

        {/* Left side with image */}
        <div
          className="hidden md:block w-1/2"
          style={{
            backgroundImage: "url('/pic/jacket.jpg')",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        ></div>

        {/* Right side form */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center bg-gradient-to-r from-sky-300 to-sky-200 relative px-8">
          
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Account</h2>

          <form onSubmit={handleSubmit} className="w-64 md:w-72">
            {/* Name */}
            <label className="block text-xs font-semibold text-gray-800 mb-1">Name:</label>
            <div className="flex items-center bg-white/90 rounded-full px-3 py-1.5 mb-3 shadow">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 bg-transparent outline-none text-xs md:text-sm"
                placeholder="Your name"
              />
              <span className="text-gray-500">👤</span>
            </div>

            {/* Email */}
            <label className="block text-xs font-semibold text-gray-800 mb-1">Email:</label>
            <div className="flex items-center bg-white/90 rounded-full px-3 py-1.5 mb-3 shadow">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent outline-none text-xs md:text-sm"
                placeholder="your@email.com"
              />
              <span className="text-gray-500">📧</span>
            </div>

            {/* Password */}
            <label className="block text-xs font-semibold text-gray-800 mb-1">Password:</label>
            <div className="flex items-center bg-white/90 rounded-full px-3 py-1.5 mb-3 shadow">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 bg-transparent outline-none text-xs md:text-sm"
                placeholder="••••••••"
              />
              <span className="text-gray-500">🔒</span>
            </div>

            {/* Confirm Password */}
            <label className="block text-xs font-semibold text-gray-800 mb-1">Confirm Password:</label>
            <div className="flex items-center bg-white/90 rounded-full px-3 py-1.5 mb-4 shadow">
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="flex-1 bg-transparent outline-none text-xs md:text-sm"
                placeholder="••••••••"
              />
              <span className="text-gray-500">🔒</span>
            </div>

            {/* Signup button */}
            <button 
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white text-xs md:text-sm font-semibold py-1.5 rounded-full shadow mb-4 transition"
            >
              Sign Up
            </button>

            {/* Divider */}
            <div className="flex items-center mb-3">
              <div className="flex-1 h-px bg-sky-400"></div>
              <span className="mx-2 text-[11px] text-gray-700">Or</span>
              <div className="flex-1 h-px bg-sky-400"></div>
            </div>

            {/* Social buttons */}
            <div className="flex justify-center gap-6 mb-3">
              <button type="button" className="flex items-center gap-2 text-xs text-blue-700 hover:underline">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[11px] font-bold">
                  f
                </span>
                <span>Facebook</span>
              </button>

              <button type="button" className="flex items-center gap-2 text-xs text-sky-600 hover:underline">
                <span className="w-5 h-5 rounded-full bg-white border border-gray-300 flex items-center justify-center text-[11px] font-bold text-red-500">
                  G
                </span>
                <span>Google</span>
              </button>
            </div>

            {/* Bottom text */}
            <p className="text-[10px] text-gray-800 text-center">
              Already have an account?{" "}
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="underline hover:text-sky-600"
              >
                Log In
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}