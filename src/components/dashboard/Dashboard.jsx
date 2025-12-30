import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Book, Library, BookmarkCheck, LogOut, Search,
    BookOpen, User, MessageCircle, RefreshCw, ChevronRight
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/actions/AuthSlice";

const UserDashboard = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);

    const [activeTab, setActiveTab] = useState("library"); // 'library' or 'borrowed'
    const [books, setBooks] = useState([]); // All books from /view-books
    const [borrowedBooks, setBorrowedBooks] = useState([]); // From /view-borrowed-books
    const [loading, setLoading] = useState(false);

    // Sidebar Navigation Items
    const navItems = [
        { id: "library", label: "Library Vault", icon: Library },
        { id: "borrowed", label: "My Borrowed", icon: BookmarkCheck },
    ];

    // Mock Data (Replace with your actual useEffect to fetch from Redux/Service)
    useEffect(() => {
        // Here you would call:
        // dispatch(viewAllBooks());
        // dispatch(viewBorrowedBooks(user.email));
    }, []);

    const handleLogout = () => dispatch(logout());

    return (
        <div className="flex min-h-screen bg-[#FDFCF8] text-slate-800 font-serif">
            {/* --- SIDEBAR --- */}
            <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col hidden md:flex shadow-2xl">
                <div className="flex items-center gap-3 mb-12 px-2">
                    <BookOpen className="text-amber-200 w-8 h-8" />
                    <span className="text-xl font-bold tracking-tight">Archivist</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-sans text-sm tracking-wide ${
                                activeTab === item.id
                                    ? "bg-amber-200 text-slate-900 font-bold shadow-lg"
                                    : "hover:bg-white/10 text-slate-400"
                            }`}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors mt-auto font-sans text-sm"
                >
                    <LogOut size={18} />
                    Exit Archive
                </button>
            </aside>

            {/* --- MAIN CONTENT --- */}
            <main className="flex-1 overflow-y-auto">
                {/* Header */}
                <header className="p-8 flex justify-between items-center border-b border-slate-100 bg-white/50 backdrop-blur-md sticky top-0 z-10">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 capitalize">
                            {activeTab === "library" ? "Universal Collection" : "Your Archive"}
                        </h1>
                        <p className="text-slate-500 font-sans text-sm">Welcome back, {user?.fullName || "Reader"}</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search by title or author..."
                                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm font-sans outline-none focus:ring-2 focus:ring-amber-200 transition-all w-64"
                            />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 font-bold border-2 border-white shadow-sm">
                            {user?.fullName?.charAt(0) || "U"}
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    {activeTab === "library" ? (
                        <LibraryGrid />
                    ) : (
                        <BorrowedList />
                    )}
                </div>
            </main>
        </div>
    );
};

/* --- SUB-COMPONENT: LIBRARY GRID (VIEW ALL BOOKS) --- */
const LibraryGrid = () => {
    // Example Mock Data for Books
    const books = [
        { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", status: "Available", cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80" },
        { id: 2, title: "Classic Philosophy", author: "Aristotle", status: "Borrowed", cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80" },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {books.map((book) => (
                <motion.div
                    whileHover={{ y: -10 }}
                    key={book.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
                >
                    <div className="h-64 relative overflow-hidden">
                        <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute top-4 right-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg ${book.status === 'Available' ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'}`}>
                                {book.status}
                            </span>
                        </div>
                    </div>
                    <div className="p-5">
                        <h3 className="font-bold text-lg mb-1 leading-tight">{book.title}</h3>
                        <p className="text-slate-500 text-sm mb-4 italic">by {book.author}</p>

                        <div className="flex gap-2">
                            <button className="flex-1 bg-slate-900 text-white py-2 rounded-lg text-xs font-bold font-sans flex items-center justify-center gap-2 hover:bg-black">
                                <Book size={14} /> Borrow
                            </button>
                            <button className="w-10 h-10 border border-slate-200 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-50">
                                <MessageCircle size={16} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

/* --- SUB-COMPONENT: BORROWED LIST (RETURN BOOKS) --- */
const BorrowedList = () => {
    // This maps to /view-borrowed-books
    const borrowed = [
        { id: 101, title: "Modern Alchemy", returnDate: "2024-05-20", cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80" }
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-4 font-sans">
            {borrowed.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-2xl flex items-center gap-6 border border-slate-100 shadow-sm">
                    <img src={item.cover} className="w-16 h-20 object-cover rounded-lg shadow-md" />
                    <div className="flex-1">
                        <h4 className="font-bold text-slate-900">{item.title}</h4>
                        <p className="text-xs text-slate-500">Due for return: <span className="text-amber-600 font-bold">{item.returnDate}</span></p>
                    </div>
                    <button className="flex items-center gap-2 bg-amber-50 text-amber-700 px-6 py-2 rounded-xl text-sm font-bold hover:bg-amber-100 transition-colors">
                        <RefreshCw size={16} />
                        Return Book
                    </button>
                </div>
            ))}
            {borrowed.length === 0 && (
                <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                    <BookmarkCheck className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-500 italic">No books currently in your possession.</p>
                </div>
            )}
        </div>
    );
};

export default UserDashboard;