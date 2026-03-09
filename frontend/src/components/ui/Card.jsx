import { cn } from "../../utils/cn";
import { motion } from "framer-motion";

export function Card({ className, children, ...props }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={cn("bg-white rounded-2xl shadow-sm border border-gray-100 p-4", className)}
            {...props}
        >
            {children}
        </motion.div>
    );
}
