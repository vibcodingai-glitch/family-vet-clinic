"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Stethoscope } from "lucide-react";
import Button from "../ui/Button";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-4" : "py-6"
                    }`}
            >
                <div className="container mx-auto px-4">
                    <div
                        className={`rounded-2xl transition-all duration-300 px-6 py-3 flex justify-between items-center ${isScrolled
                                ? "bg-white/80 backdrop-blur-lg shadow-lg border border-white/20"
                                : "bg-transparent"
                            }`}
                    >
                        <Link
                            href="/"
                            className={`flex items-center space-x-2 text-2xl font-bold transition-colors ${isScrolled ? "text-primary-900" : "text-white"
                                }`}
                        >
                            <div className={`p-2 rounded-lg ${isScrolled ? "bg-primary-100 text-primary-600" : "bg-white/20 text-white backdrop-blur-md"}`}>
                                <Stethoscope size={24} />
                            </div>
                            <span>FamilyVet</span>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            {["Home", "Services", "Testimonials"].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item.toLowerCase())}
                                    className={`font-medium transition-colors hover:opacity-80 ${isScrolled ? "text-gray-600" : "text-white/90"
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                            <Button
                                size="sm"
                                variant={isScrolled ? "primary" : "secondary"}
                                onClick={() => scrollToSection("contact")}
                            >
                                Book Now
                            </Button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? "text-gray-900 hover:bg-gray-100" : "text-white hover:bg-white/20"
                                }`}
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl md:hidden pt-24 px-6 animate-fade-in">
                    <div className="flex flex-col space-y-6 text-center">
                        {["Home", "Services", "Testimonials", "Contact"].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase())}
                                className="text-2xl font-bold text-gray-900 hover:text-primary-600 transition-colors"
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}
