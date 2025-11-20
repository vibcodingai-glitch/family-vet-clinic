import React from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
}

export default function Button({
    children,
    className = "",
    variant = "primary",
    size = "md",
    isLoading = false,
    ...props
}: ButtonProps) {
    const baseStyles = "font-semibold rounded-full transition-all duration-300 flex items-center justify-center active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-primary-500/30",
        secondary: "bg-white text-primary-900 hover:bg-gray-50 shadow-md hover:shadow-lg",
        outline: "border-2 border-primary-200 text-primary-700 hover:border-primary-600 hover:bg-primary-50",
        ghost: "text-gray-600 hover:text-primary-600 hover:bg-primary-50",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {children}
        </button>
    );
}
