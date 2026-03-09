import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import { Card } from "../components/ui/Card";
import { Users, Calendar, TrendingUp, Settings } from "lucide-react";

export default function AdminDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalTechnicians: 0,
        totalBookings: 0,
        revenue: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // For this mockup, we'll fetch real arrays to compute lengths
                // In a production app, this would be a single /api/admin/stats route
                const [usersRes, bookingsRes] = await Promise.all([
                    api.get('/users/technicians'), // Mocks as users for now
                    api.get('/bookings/me') // Assuming admin sees all bookings
                ]);

                const totalBookings = bookingsRes.data.length;
                const revenue = bookingsRes.data.reduce((sum, b) => b.status === "completed" ? sum + b.price : sum, 0);

                setStats({
                    totalUsers: usersRes.data.length * 3 + 12, // Mocking customers metric
                    totalTechnicians: usersRes.data.length,
                    totalBookings,
                    revenue
                });
            } catch (error) {
                console.error("Admin stats failed:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="pb-24 min-h-screen bg-gray-50">
            <div className="bg-gray-900 px-6 pt-10 pb-8 text-white shadow-md rounded-b-3xl">
                <h1 className="text-2xl font-bold">Admin Portal</h1>
                <p className="text-gray-400 mt-1">System Overview & Management</p>
            </div>

            <div className="px-5 mt-6 grid grid-cols-2 gap-4">
                <Card className="flex flex-col p-4 border-none shadow-sm bg-white">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-3">
                        <Users className="w-5 h-5" />
                    </div>
                    <p className="text-gray-500 text-sm font-medium">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                </Card>

                <Card className="flex flex-col p-4 border-none shadow-sm bg-white">
                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-3">
                        <Calendar className="w-5 h-5" />
                    </div>
                    <p className="text-gray-500 text-sm font-medium">Bookings</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalBookings}</p>
                </Card>

                <Card className="flex flex-col p-4 border-none shadow-sm bg-white">
                    <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-3">
                        <TrendingUp className="w-5 h-5" />
                    </div>
                    <p className="text-gray-500 text-sm font-medium">Est Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">${stats.revenue}</p>
                </Card>

                <Card className="flex flex-col p-4 border-none shadow-sm bg-white">
                    <div className="w-10 h-10 bg-gray-100 text-gray-600 rounded-lg flex items-center justify-center mb-3">
                        <Settings className="w-5 h-5" />
                    </div>
                    <p className="text-gray-500 text-sm font-medium">System</p>
                    <p className="text-lg font-bold text-gray-900 cursor-pointer hover:underline">Manage</p>
                </Card>
            </div>

            <div className="px-5 mt-8">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
                <Card className="border-none shadow-sm">
                    <div className="text-center py-6 text-gray-500 text-sm">
                        Detailed tracking will appear here when connected to Live Data.
                    </div>
                </Card>
            </div>
        </div>
    );
}
