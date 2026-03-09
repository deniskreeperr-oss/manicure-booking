import React from "react";
import { Button } from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";

export default function Login() {
    const { setUser } = useAuth();

    // Mock login for local dev (since Telegram WebApp auto-logs in real scenario)
    const handleDevLogin = (role) => {
        setUser({ id: "123", firstName: "Dev", role });
        localStorage.setItem("token", "dummy_token"); // Bypass loading
    };

    return (
        <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-6 text-center">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-xl"
            >
                <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                    💅
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">LuxeNails</h1>
                <p className="text-gray-500 mb-8">
                    The easiest way to book your next manicure appointment.
                </p>

                <div className="space-y-3">
                    <Button className="w-full" size="lg" onClick={() => handleDevLogin("customer")}>
                        Login as Customer
                    </Button>
                    <Button variant="secondary" className="w-full" size="lg" onClick={() => handleDevLogin("technician")}>
                        Login as Technician
                    </Button>
                    <Button variant="ghost" className="w-full text-xs" size="sm" onClick={() => handleDevLogin("admin")}>
                        Login as Admin (Dev)
                    </Button>
                </div>
            </motion.div>
        </div>
    );
}
