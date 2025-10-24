import React, { useState } from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import { auth, provider } from "../firebase";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // ✅ Email/Password Firebase Signup
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("✅ User signed up:", userCredential.user);
      setMessage("✅ Signup successful!");
      setEmail("");
      setPassword("");
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (error) {
      console.error("❌ Signup error:", error);
      setMessage("❌ " + error.message);
    }
  };

  // ✅ Google Signup
  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("✅ Google Signup:", user);
      navigate("/dashboard");
    } catch (error) {
      console.error("❌ Google signup error:", error);
      setMessage("❌ Google signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 text-gray-900">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md space-y-6"
      >
        <h2 className="text-2xl font-bold text-center">🚀 Create Account</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <Input
              type="email"
              required
              className="peer pl-10"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Mail className="absolute left-3 top-3 text-gray-400 peer-focus:text-blue-500" />
            <label
              htmlFor="email"
              className="absolute left-10 top-1/2 transform -translate-y-1/2 text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base"
            >
              Email
            </label>
          </div>

          <div className="relative">
            <Input
              type="password"
              required
              className="peer pl-10"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Lock className="absolute left-3 top-3 text-gray-400 peer-focus:text-blue-500" />
            <label
              htmlFor="password"
              className="absolute left-10 top-1/2 transform -translate-y-1/2 text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base"
            >
              Password
            </label>
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 transition">
            Sign Up
          </Button>

          {message && <div className="text-sm text-center mt-2">{message}</div>}

          <div className="text-center text-sm text-gray-500">or</div>

          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-2"
            onClick={handleGoogleSignup}
          >
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Sign up with Google
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default Signup;
