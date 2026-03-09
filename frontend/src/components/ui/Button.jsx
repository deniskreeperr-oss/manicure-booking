import { cn } from "../../utils/cn";
import { motion } from "framer-motion";

export function Button({ className, variant = "primary", size = "md", children, ...props }) {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-xl";

    const variants = {
        primary: "bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500",
        secondary: "bg-purple-100 text-purple-900 hover:bg-purple-200 focus:ring-purple-500",
        outline: "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-purple-500",
        ghost: "bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500",
    };

    const sizes = {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-4 py-2",
        lg: "h-14 px-8 text-lg font-semibold",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.97 }}
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </motion.button>
    );
}
