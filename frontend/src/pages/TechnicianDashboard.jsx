import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Calendar, Clock, Check, X, ImagePlus, Plus } from "lucide-react";

export default function TechnicianDashboard() {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await api.get('/bookings/me');
                setAppointments(res.data);
            } catch (err) {
                console.error("Failed to fetch appointments", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.put(`/bookings/${id}/status`, { status: newStatus });
            setAppointments(prev => prev.map(app => app._id === id ? { ...app, status: newStatus } : app));
        } catch (err) {
            console.error("Failed to update status", err);
            alert("Status update failed");
        }
    };

    return (
        <div className="pb-24 min-h-screen bg-gray-50">
            <div className="bg-purple-600 px-6 pt-10 pb-8 text-white shadow-md rounded-b-3xl">
                <h1 className="text-2xl font-bold">Tech Dashboard</h1>
                <p className="text-purple-200 mt-1">Manage your appointments & portfolio</p>
            </div>

            {/* Quick Stats / Actions */}
            <div className="px-5 mt-6 grid grid-cols-2 gap-4">
                <Card className="flex flex-col items-center justify-center p-6 bg-white border-none shadow-sm cursor-pointer hover:bg-gray-50">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-3">
                        <ImagePlus className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-gray-800 text-sm">Add to Portfolio</span>
                </Card>
                <Card className="flex flex-col items-center justify-center p-6 bg-white border-none shadow-sm cursor-pointer hover:bg-gray-50">
                    <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mb-3">
                        <Plus className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-gray-800 text-sm">Add Service</span>
                </Card>
            </div>

            <div className="px-5 mt-8">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Upcoming Appointments</h2>
                <div className="space-y-4">
                    {loading ? (
                        <div className="flex justify-center py-5">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                        </div>
                    ) : appointments.map((app) => (
                        <Card key={app._id} className={app.status === 'pending' ? 'border-l-4 border-l-yellow-400' : 'border-l-4 border-l-green-400'}>
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-gray-900">{app.serviceName}</h3>
                                    <p className="text-sm font-medium text-gray-600">for {app.customer.firstName}</p>
                                </div>
                                <span className="font-bold text-purple-600">${app.price}</span>
                            </div>

                            <div className="space-y-1 mb-4">
                                <div className="flex items-center text-xs text-gray-500">
                                    <Calendar className="w-3 h-3 mr-2" />
                                    <span>{new Date(app.date).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center text-xs text-gray-500">
                                    <Clock className="w-3 h-3 mr-2" />
                                    <span>{new Date(app.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                            </div>

                            {app.status === 'pending' ? (
                                <div className="flex gap-2">
                                    <Button className="flex-1 bg-green-500 hover:bg-green-600" onClick={() => handleStatusChange(app._id, 'confirmed')}>
                                        <Check className="w-4 h-4 mr-1" /> Accept
                                    </Button>
                                    <Button variant="outline" className="flex-1 text-red-500 border-red-200 hover:bg-red-50" onClick={() => handleStatusChange(app._id, 'cancelled')}>
                                        <X className="w-4 h-4 mr-1" /> Decline
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex justify-center items-center py-2 bg-gray-50 rounded-lg text-sm font-semibold text-green-700">
                                    <Check className="w-4 h-4 mr-1" /> Confirmed
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
