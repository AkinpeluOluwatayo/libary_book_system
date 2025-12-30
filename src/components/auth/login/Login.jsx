import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, ShieldCheck, UserPlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, resetAuthState } from "../../../redux/actions/AuthSlice";
import toast, { Toaster } from "react-hot-toast";

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Pulling state from Redux
    const { loading, error: reduxError, user } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);

    // Watch for login success or failure
    useEffect(() => {
        if (user) {
            toast.success(`Welcome back, ${user.email || 'Reader'}!`);
            // Delay navigation slightly so user can see the toast
            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);
        }

        if (reduxError) {
            toast.error(reduxError);
            // Optional: clear error after showing toast
            dispatch(resetAuthState());
        }
    }, [user, reduxError, navigate, dispatch]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser(formData));
    };

    return (
        <div className="min-h-screen flex bg-[#FDFCF8] text-slate-800 font-serif relative">
            {/* 1. Add the Toaster Component to the top level */}
            <Toaster position="top-center" reverseOrder={false} />

            {/* --- MODERN ADMIN SHORTCUT --- */}
            <div className="absolute top-8 right-8 z-20">
                <Link to="/adminlogin">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group flex items-center gap-3 px-4 py-2 bg-white/80 backdrop-blur-md border border-slate-200 rounded-full cursor-pointer hover:border-slate-900 transition-all shadow-sm"
                    >
                        <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-amber-200 group-hover:bg-amber-200 group-hover:text-slate-900 transition-colors">
                            <ShieldCheck size={16} />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-slate-500 group-hover:text-slate-900 font-sans">ADMIN PORTAL</span>
                    </motion.div>
                </Link>
            </div>

            {/* Left Side: Aesthetic Book Imagery */}
            <div className="hidden lg:flex w-1/2 relative bg-slate-900 items-center justify-center p-12 overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <img
                        src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80"
                        alt="Library"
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
                        <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">The Archivist</h1>
                        <p className="text-amber-50/80 text-xl italic max-w-md mx-auto font-light">
                            "Books are a uniquely portable magic."
                        </p>
                    </motion.div>
                </div>
                <div className="absolute top-12 left-12 w-24 h-24 border-t border-l border-white/20"></div>
                <div className="absolute bottom-12 right-12 w-24 h-24 border-b border-r border-white/20"></div>
            </div>

            {/* Right Side: Clean Login UI */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20">
                <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="mb-12">
                        <h2 className="text-5xl font-bold text-slate-900 mb-3 tracking-tight">Login</h2>
                        <p className="text-slate-500 font-sans tracking-tight">Enter your details to access your collection.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Account Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-4 bg-transparent border-b-2 border-slate-200 outline-none focus:border-slate-900 transition-all text-lg"
                                    placeholder="reader@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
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

                        <button
                            disabled={loading}
                            className="w-full mt-4 bg-slate-900 text-white py-5 rounded-none font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl active:scale-[0.99] disabled:opacity-50"
                        >
                            {loading ? "Searching Archives..." : "AUTHENTICATE"}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    <div className="mt-16 text-center border-t border-slate-100 pt-8 flex flex-col gap-6">
                        <p className="text-slate-400 font-sans text-sm">
                            Don't have an archive yet?
                            <Link to="/signup" className="ml-2 text-slate-900 font-bold hover:underline tracking-tight">
                                CREATE ACCOUNT
                            </Link>
                        </p>

                        {/* HIGHLY VISIBLE ADMIN LINK */}
                        <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl group hover:border-blue-200 transition-all">
                            <p className="text-[11px] text-slate-400 uppercase tracking-[0.1em] font-sans mb-1">Administrative Access</p>
                            <Link to="/adminlogin" className="flex items-center justify-center gap-2 text-slate-900 font-bold hover:text-blue-600 transition-colors">
                                <UserPlus size={16} />
                                ADMIN LOGIN
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;