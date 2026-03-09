import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import { Card } from "../components/ui/Card";
import { Calendar, Clock, MapPin } from "lucide-react";

export default function Bookings() {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await api.get('/bookings/me');
                setBookings(res.data);
            } catch (err) {
                console.error("Failed to fetch bookings", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-700';
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            case 'completed': return 'bg-gray-100 text-gray-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="pb-24 min-h-screen bg-gray-50">
            <div className="bg-white px-6 pt-10 pb-4 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
            </div>

            <div className="px-5 mt-6 space-y-4">
                {loading ? (
                    <div className="flex justify-center py-10">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                    </div>
                ) : (
                    bookings.map((booking) => (
                        <Card key={booking._id} className="relative overflow-hidden">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900">{booking.serviceName}</h3>
                                    <p className="text-gray-500 font-medium">with {booking.technician.firstName}</p>
                                </div>
                                <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${getStatusColor(booking.status)}`}>
                                    {booking.status}
                                </span>
                            </div>

                            <div className="space-y-2 mt-4">
                                <div className="flex items-center text-sm text-gray-600">
                                    <Calendar className="w-4 h-4 mr-3 text-purple-600" />
                                    <span>{new Date(booking.date).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <Clock className="w-4 h-4 mr-3 text-purple-600" />
                                    <span>{new Date(booking.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                            </div>

                            <div className="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">
                                <span className="font-bold text-lg text-gray-900">${booking.price}</span>
                                {booking.status === 'confirmed' || booking.status === 'pending' ? (
                                    <button
                                        onClick={async () => {
                                            if (window.confirm("Cancel this booking?")) {
                                                try {
                                                    await api.put(`/bookings/${booking._id}/status`, { status: 'cancelled' });
                                                    setBookings(prev => prev.map(b => b._id === booking._id ? { ...b, status: 'cancelled' } : b));
                                                } catch (e) {
                                                    console.error(e);
                                                }
                                            }
                                        }}
                                        className="text-red-500 text-sm font-semibold hover:text-red-700 transition-colors"
                                    >
                                        Cancel Booking
                                    </button>
                                ) : null}
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
