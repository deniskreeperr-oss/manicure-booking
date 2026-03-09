import React, { useState, useEffect } from "react";
import api from "../api";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Star, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function CustomerDashboard() {
    const [technicians, setTechnicians] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // In actual implementation this fetches from real API
        // For now, let's inject mock data if api fails or is empty, to demonstrate the UI design.
        const fetchTechs = async () => {
            try {
                const res = await api.get('/users/technicians');

                // If the DB is empty, let's inject default preview data so the UI doesn't look broken
                if (res.data.length === 0) {
                    setTechnicians([
                        { _id: '1', firstName: 'Elena', lastName: 'Ivanova', rating: 4.9, reviewCount: 124, portfolio: [{ imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=400&h=400' }] },
                        { _id: '2', firstName: 'Maria', lastName: 'Smirnova', rating: 4.7, reviewCount: 89, portfolio: [{ imageUrl: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=400&h=400' }] },
                        { _id: '3', firstName: 'Anna', lastName: 'Kuznetsova', rating: 5.0, reviewCount: 205, portfolio: [{ imageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=400&h=400' }] }
                    ]);
                } else {
                    setTechnicians(res.data);
                }
                setLoading(false);
            } catch (err) {
                console.error(err);
            }
        };
        fetchTechs();
    }, []);

    return (
        <div className="pb-20">
            <div className="bg-purple-600 rounded-b-3xl px-6 pt-10 pb-8 text-white shadow-md">
                <h1 className="text-2xl font-bold mb-1">Book your manicure</h1>
                <p className="text-purple-200">Find the best technicians around you</p>
            </div>

            <div className="px-5 -mt-4">
                <input
                    type="text"
                    placeholder="Search technicians..."
                    className="w-full bg-white text-gray-800 rounded-xl px-4 py-3 shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
            </div>

            <div className="px-5 mt-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Top Rated</h2>

                {loading ? (
                    <div className="flex justify-center py-10">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {technicians.map((tech, i) => (
                            <motion.div
                                key={tech._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                onClick={() => navigate(`/technician/${tech._id}`)}
                            >
                                <Card className="flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow">
                                    <img
                                        src={tech.portfolio[0]?.imageUrl || "https://via.placeholder.com/150"}
                                        alt={tech.firstName}
                                        className="w-20 h-20 rounded-xl object-cover"
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-900">{tech.firstName} {tech.lastName}</h3>
                                        <div className="flex items-center text-sm text-gray-500 mt-1">
                                            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                                            <span className="font-medium text-gray-700 mr-1">{tech.rating}</span>
                                            <span>({tech.reviewCount} reviews)</span>
                                        </div>
                                        <div className="flex items-center text-xs text-gray-400 mt-1">
                                            <MapPin className="w-3 h-3 mr-1" />
                                            <span>City Center</span>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
