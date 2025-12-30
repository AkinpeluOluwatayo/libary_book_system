import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Mail, Lock, User, Phone, MapPin, Eye, EyeOff, ArrowRight, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate();

    // Matching what a typical UserSignUpRequest DTO expects
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        phoneNumber: "",
        address: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        // Here is where you will eventually call your API
        // fetch('http://localhost:8080/api/register', { ... })

        setTimeout(() => {
            if (formData.password.length < 6) {
                setError("Password must be at least 6 characters.");
                setLoading(false);
            } else {
                console.log("Registering user:", formData);
                navigate("/login");
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen flex bg-[#FDFCF8] text-slate-800 font-serif">
            {/* Left Side: Aesthetic Cover (Matches Login) */}
            <div className="hidden lg:flex w-1/2 relative bg-slate-900 items-center justify-center p-12 overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <img
                        src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80"
                        alt="Classic Library"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <BookOpen className="w-20 h-20 text-amber-200 mx-auto mb-8 stroke-[1px]" />
                        <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">Join the Registry</h1>
                        <p className="text-amber-50/80 text-xl italic max-w-md mx-auto font-light">
                            "Every secret of a writer's soul, every experience of his life, every quality of his mind, is written large in his works."
                        </p>
                    </motion.div>
                </div>
                <div className="absolute top-12 left-12 w-24 h-24 border-t border-l border-white/20"></div>
                <div className="absolute bottom-12 right-12 w-24 h-24 border-b border-r border-white/20"></div>
            </div>

            {/* Right Side: Signup Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md my-8"
                >
                    <div className="mb-8">
                        <h2 className="text-5xl font-bold text-slate-900 mb-3">Register</h2>
                        <p className="text-slate-500 font-sans tracking-tight">Become a member of the Archivist community.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                        {/* Full Name */}
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                <input
                                    type="text"
                                    name="fullName"
                                    required
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-3 bg-transparent border-b border-slate-200 outline-none focus:border-slate-900 transition-all"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-3 bg-transparent border-b border-slate-200 outline-none focus:border-slate-900 transition-all"
                                    placeholder="reader@example.com"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Create Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    required
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-12 py-3 bg-transparent border-b border-slate-200 outline-none focus:border-slate-900 transition-all"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 p-2"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Phone Number */}
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    required
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-3 bg-transparent border-b border-slate-200 outline-none focus:border-slate-900 transition-all"
                                    placeholder="+1 234 567 890"
                                />
                            </div>
                        </div>

                        {/* Address */}
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Physical Address</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-3 bg-transparent border-b border-slate-200 outline-none focus:border-slate-900 transition-all"
                                    placeholder="Street, City, Country"
                                />
                            </div>
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-2 text-red-600 text-xs py-2"
                                >
                                    <AlertCircle size={14} />
                                    <span>{error}</span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            disabled={loading}
                            className="w-full mt-6 bg-slate-900 text-white py-4 rounded-none font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl active:scale-[0.99] disabled:opacity-50 tracking-widest"
                        >
                            {loading ? "RECORDING ENTRY..." : "CREATE ARCHIVE"}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    <div className="mt-12 text-center border-t border-slate-100 pt-6">
                        <p className="text-slate-400 font-sans text-sm">
                            Already a member?
                            <Link to="/login" className="ml-2 text-slate-900 font-bold hover:underline tracking-tight">
                                SIGN IN
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;