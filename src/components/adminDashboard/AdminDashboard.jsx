import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { adminServices } from "../../services/AdminServices";
import { PlusCircle, Users, BookOpen, AlertCircle, CheckCircle, Loader2 } from "lucide-react";

function AdminDashboard() {
    const { token } = useSelector((state) => state.auth);

    // State for Data
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    // State for New Book Form
    const [bookForm, setBookForm] = useState({
        title: "",
        author: "",
        isbn: "",
        quantity: 1
    });

    // Load Users on Component Mount
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const data = await adminServices.getAllUsers(token);
            setUsers(data || []);
        } catch (err) {
            setMessage({ type: "error", text: "Failed to load users." });
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setBookForm({ ...bookForm, [e.target.name]: e.target.value });
    };

    const handleAddBook = async (e) => {
        e.preventDefault();
        setActionLoading(true);
        setMessage({ type: "", text: "" });

        try {
            await adminServices.addBook(bookForm, token);
            setMessage({ type: "success", text: "Book added to library successfully!" });
            setBookForm({ title: "", author: "", isbn: "", quantity: 1 });
        } catch (err) {
            setMessage({ type: "error", text: "Failed to add book. Please check details." });
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen dark:bg-slate-900">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                        <Shield className="text-blue-600" /> Admin Control Panel
                    </h1>
                    {message.text && (
                        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                            message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        }`}>
                            {message.type === "success" ? <CheckCircle size={16}/> : <AlertCircle size={16}/>}
                            {message.text}
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Column 1: Add Book Form */}
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
                        <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 dark:text-white">
                            <PlusCircle size={20} className="text-blue-600" /> Add New Book
                        </h2>
                        <form onSubmit={handleAddBook} className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Book Title</label>
                                <input name="title" value={bookForm.title} onChange={handleInputChange} className="w-full p-3 mt-1 rounded-xl border dark:bg-slate-700 dark:text-white dark:border-slate-600" required />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Author</label>
                                <input name="author" value={bookForm.author} onChange={handleInputChange} className="w-full p-3 mt-1 rounded-xl border dark:bg-slate-700 dark:text-white dark:border-slate-600" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">ISBN</label>
                                    <input name="isbn" value={bookForm.isbn} onChange={handleInputChange} className="w-full p-3 mt-1 rounded-xl border dark:bg-slate-700 dark:text-white dark:border-slate-600" required />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Qty</label>
                                    <input type="number" name="quantity" value={bookForm.quantity} onChange={handleInputChange} className="w-full p-3 mt-1 rounded-xl border dark:bg-slate-700 dark:text-white dark:border-slate-600" required />
                                </div>
                            </div>
                            <button disabled={actionLoading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex justify-center items-center gap-2">
                                {actionLoading ? <Loader2 className="animate-spin" /> : "Add to Inventory"}
                            </button>
                        </form>
                    </div>

                    {/* Column 2 & 3: View Users Table */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold flex items-center gap-2 dark:text-white">
                                <Users size={20} className="text-blue-600" /> Registered Users
                            </h2>
                            <button onClick={fetchUsers} className="text-sm text-blue-600 hover:underline">Refresh List</button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                <tr className="border-b dark:border-slate-700">
                                    <th className="pb-4 font-semibold text-slate-600 dark:text-slate-400">User Details</th>
                                    <th className="pb-4 font-semibold text-slate-600 dark:text-slate-400">Address</th>
                                    <th className="pb-4 font-semibold text-slate-600 dark:text-slate-400">Phone</th>
                                </tr>
                                </thead>
                                <tbody>
                                {loading ? (
                                    <tr><td colSpan="3" className="py-10 text-center text-slate-400">Loading users...</td></tr>
                                ) : users.length === 0 ? (
                                    <tr><td colSpan="3" className="py-10 text-center text-slate-400">No users registered yet.</td></tr>
                                ) : (
                                    users.map((user, idx) => (
                                        <tr key={idx} className="border-b last:border-0 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                                            <td className="py-4">
                                                <p className="font-bold dark:text-white">{user.email}</p>
                                                <p className="text-xs text-slate-500 uppercase">{user.roles}</p>
                                            </td>
                                            <td className="py-4 text-slate-600 dark:text-slate-300">{user.address}</td>
                                            <td className="py-4 text-slate-600 dark:text-slate-300">{user.phoneNumber}</td>
                                        </tr>
                                    ))
                                )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;