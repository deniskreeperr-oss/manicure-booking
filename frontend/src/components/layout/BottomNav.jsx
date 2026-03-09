import React from "react";
import { Home, Calendar, User as UserIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function BottomNav() {
    const location = useLocation();
    const { user } = useAuth();

    if (!user) return null;

    const isActive = (path) => location.pathname === path;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around py-3 px-6 pb-safe z-50">
            <Link to="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-purple-600' : 'text-gray-400'}`}>
                <Home className="w-6 h-6" />
                <span className="text-[10px] font-medium">Home</span>
            </Link>

            <Link to="/bookings" className={`flex flex-col items-center gap-1 ${isActive('/bookings') ? 'text-purple-600' : 'text-gray-400'}`}>
                <Calendar className="w-6 h-6" />
                <span className="text-[10px] font-medium">Bookings</span>
            </Link>

            {user.role === 'admin' ? (
                <Link to="/admin" className={`flex flex-col items-center gap-1 ${isActive('/admin') ? 'text-purple-600' : 'text-gray-400'}`}>
                    <UserIcon className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Admin</span>
                </Link>
            ) : (
                <Link to="/profile" className={`flex flex-col items-center gap-1 ${isActive('/profile') ? 'text-purple-600' : 'text-gray-400'}`}>
                    <UserIcon className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Profile</span>
                </Link>
            )}
        </div>
    );
}
