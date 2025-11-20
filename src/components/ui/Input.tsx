import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export default function Input({ label, error, className = "", ...props }: InputProps) {
    return (
        <div className="w-full group">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1 transition-colors group-focus-within:text-primary-600">
                    {label}
                </label>
            )}
            <input
                className={`w-full px-5 py-3 bg-gray-50 border rounded-xl outline-none transition-all duration-200 
          ${error
                        ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                        : "border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 hover:border-gray-300"
                    } ${className}`}
                {...props}
            />
            {error && <p className="mt-1.5 ml-1 text-xs text-red-500 font-medium animate-slide-up">{error}</p>}
        </div>
    );
}
