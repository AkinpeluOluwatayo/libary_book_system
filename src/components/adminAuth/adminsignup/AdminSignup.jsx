import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "../../../redux/actions/AuthSlice"; // Assuming your AuthSlice handles the logic

const AdminSignup = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { loading, error: reduxError } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        roles: "ADMIN" // Hardcoding the role for this specific page
    });

    const [showPassword, setShowPassword] = useState(false);
    const [localError, setLocalError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (localError) setLocalError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password.length < 8) {
            setLocalError("Admin passwords must be at least 8 characters.");
            return;
        }

        // Dispatching to Redux
        dispatch(signupUser(formData));
    };

    return (
        <div className="min-h-screen flex bg-[#FDFCF8] text-slate-800 font-serif">
            {/* Left Side: Aesthetic Cover (Admin Variation) */}
            <div className="hidden lg:flex w-1/2 relative bg-slate-900 items-center justify-center p-12 overflow-hidden">
                <div className="absolute inset-0 opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80"
                        alt="Classic Study"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <ShieldCheck className="w-20 h-20 text-amber-200 mx-auto mb-8 stroke-[1px]" />
                        <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">Admin Registry</h1>
                        <p className="text-amber-50/80 text-xl italic max-w-md mx-auto font-light">
                            "With great knowledge comes the responsibility of the Curator."
                        </p>
                    </motion.div>
                </div>
                <div className="absolute top-12 left-12 w-24 h-24 border-t border-l border-white/20"></div>
                <div className="absolute bottom-12 right-12 w-24 h-24 border-b border-r border-white/20"></div>
            </div>

            {/* Right Side: Simplified Signup Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20">
                <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] mb-4 uppercase">
                            Secure Access Required
                        </div>
                        <h2 className="text-5xl font-bold text-slate-900 mb-3 tracking-tight">Register</h2>
                        <p className="text-slate-500 font-sans tracking-tight">Initialize your administrative credentials.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8 font-sans">
                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Admin Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-4 bg-transparent border-b-2 border-slate-200 outline-none focus:border-slate-900 transition-all text-lg"
                                    placeholder="admin@archivists.com"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Master Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    required
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-12 py-4 bg-transparent border-b-2 border-slate-200 outline-none focus:border-slate-900 transition-all text-lg"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 p-2"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <AnimatePresence>
                            {(localError || reduxError) && (
                                <motion.div
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-2 text-red-600 text-sm py-2"
                                >
                                    <AlertCircle size={16} />
                                    <span>{localError || reduxError}</span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            disabled={loading}
                            className="w-full mt-4 bg-slate-900 text-white py-5 rounded-none font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl active:scale-[0.99] disabled:opacity-50"
                        >
                            {loading ? "INITIALIZING..." : "SIGN UP AS ADMIN"}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    <div className="mt-16 text-center border-t border-slate-100 pt-8">
                        <p className="text-slate-400 font-sans text-sm">
                            Already have authority?
                            <Link to="/adminlogin" className="ml-2 text-slate-900 font-bold hover:underline tracking-tight">
                                SIGN IN
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AdminSignup;