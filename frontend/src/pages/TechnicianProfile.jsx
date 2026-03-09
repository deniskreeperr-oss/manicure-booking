import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { Button } from "../components/ui/Button";
import { ChevronLeft, Star, MapPin, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format, addDays } from "date-fns";

export default function TechnicianProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [tech, setTech] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedService, setSelectedService] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);

    // Mock available dates next 7 days
    const availableDates = Array.from({ length: 7 }).map((_, i) => addDays(new Date(), i + 1));

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get(`/users/technician/${id}`);
                setTech(res.data);
            } catch (err) {
                console.error("Error fetching tech profile:", err);
                // Fallback mock if invalid DB for demo purposes
                setTech({
                    _id: id,
                    firstName: "Elena",
                    lastName: "Ivanova",
                    rating: 4.9,
                    reviewCount: 124,
                    portfolio: [
                        { imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=400&h=400" },
                        { imageUrl: "https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=400&h=400" },
                        { imageUrl: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=400&h=400" }
                    ],
                    services: [
                        { _id: 's1', name: "Classic Manicure", price: 25, duration: 45 },
                        { _id: 's2', name: "Gel Extension", price: 50, duration: 90 },
                        { _id: 's3', name: "Nail Art (per nail)", price: 5, duration: 10 },
                    ]
                });
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [id]);

    if (loading) return <div className="flex h-screen items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div></div>;
    if (!tech) return <div>Not found</div>;

    return (
        <div className="pb-24 bg-gray-50 min-h-screen">
            {/* Header Image & Back button */}
            <div className="relative h-64 bg-gray-200">
                <img
                    src={tech.portfolio[0]?.imageUrl || "https://via.placeholder.com/400"}
                    alt="cover"
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-gray-800 shadow-sm"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                </div>
                <div className="absolute -bottom-6 left-6 w-24 h-24 rounded-full border-4 border-white overflow-hidden bg-white shadow-md">
                    <img src={tech.portfolio[0]?.imageUrl || "https://via.placeholder.com/150"} className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="mt-8 px-6">
                <h1 className="text-2xl font-bold text-gray-900">{tech.firstName} {tech.lastName}</h1>
                <div className="flex items-center text-sm text-gray-500 mt-2 gap-4">
                    <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                        <span className="font-medium text-gray-700 mr-1">{tech.rating}</span>
                        <span>({tech.reviewCount})</span>
                    </div>
                    <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>City Center</span>
                    </div>
                </div>

                {/* Portfolio Carousel */}
                <h2 className="text-lg font-bold text-gray-900 mt-8 mb-4">Portfolio</h2>
                <div className="flex gap-3 overflow-x-auto pb-4 snap-x">
                    {tech.portfolio.map((img, idx) => (
                        <div key={idx} className="shrink-0 snap-start">
                            <img src={img.imageUrl} className="w-32 h-32 rounded-2xl object-cover shadow-sm" />
                        </div>
                    ))}
                </div>

                {/* Services */}
                <h2 className="text-lg font-bold text-gray-900 mt-6 mb-4">Select Service</h2>
                <div className="space-y-3 mb-8">
                    {tech.services.map((service) => (
                        <div
                            key={service._id}
                            onClick={() => setSelectedService(service)}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer ${selectedService?._id === service._id ? 'border-purple-600 bg-purple-50' : 'border-gray-200 bg-white'}`}
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-semibold text-gray-900">{service.name}</h3>
                                    <p className="text-sm text-gray-500">{service.duration} mins</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-purple-600">${service.price}</span>
                                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedService?._id === service._id ? 'border-purple-600 bg-purple-600' : 'border-gray-300'}`}>
                                        {selectedService?._id === service._id && <CheckCircle2 className="w-4 h-4 text-white" />}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Calendar / Date Selection (Simplified) */}
                <AnimatePresence>
                    {selectedService && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Select Date</h2>
                            <div className="flex gap-3 overflow-x-auto pb-4 snap-x">
                                {availableDates.map((date, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => setSelectedDate(date)}
                                        className={`shrink-0 snap-start w-16 h-20 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors ${selectedDate === date ? 'bg-purple-600 text-white shadow-md' : 'bg-white border border-gray-200 text-gray-800'}`}
                                    >
                                        <span className="text-xs uppercase font-medium">{format(date, 'EEE')}</span>
                                        <span className="text-xl font-bold mt-1">{format(date, 'd')}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Floating Action Button for Booking */}
            <AnimatePresence>
                {selectedService && selectedDate && (
                    <motion.div
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        exit={{ y: 100 }}
                        className="fixed bottom-16 left-0 right-0 p-4 bg-white border-t border-gray-100 z-40 px-6 pb-safe"
                    >
                        <Button className="w-full shadow-lg h-14" size="lg" onClick={async () => {
                            try {
                                await api.post('/bookings', {
                                    technicianId: tech._id,
                                    serviceName: selectedService.name,
                                    price: selectedService.price,
                                    date: selectedDate.toISOString(),
                                    notes: ""
                                });
                                navigate('/bookings');
                            } catch (err) {
                                console.error("Booking failed:", err);
                                alert("Booking Failed. Are you logged in?");
                            }
                        }}>
                            Book {selectedService.name} - ${selectedService.price}
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
