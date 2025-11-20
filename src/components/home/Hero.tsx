"use client";

import Image from "next/image";
import { useForm } from "react-hook-form";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type FormData = {
    name: string;
    phone: string;
    email: string;
    message: string;
};

export default function Hero() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        try {
            const response = await fetch("/api/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            setSuccess(true);
            reset();
            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            console.error(error);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/60 to-transparent z-10" />
                <Image
                    src="/images/vet/karsten-winegeart-KIVQIZnDbWI-unsplash.jpg"
                    alt="Vet Clinic Background"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            <div className="container mx-auto px-4 z-20 relative">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="text-white space-y-8 animate-slide-up">
                        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            <span className="text-sm font-medium">Accepting New Patients</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                            Modern Care for <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-primary-100">
                                Your Best Friend
                            </span>
                        </h1>

                        <p className="text-xl text-slate-200 max-w-lg leading-relaxed">
                            Experience veterinary care reimagined. State-of-the-art facilities, compassionate staff, and a stress-free environment for your pets.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                                Book Appointment
                            </Button>
                            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white hover:border-white">
                                Explore Services
                            </Button>
                        </div>

                        <div className="pt-8 flex items-center gap-8 text-sm font-medium text-slate-300">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-primary-400" size={20} />
                                <span>24/7 Emergency</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-primary-400" size={20} />
                                <span>Expert Vets</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-primary-400" size={20} />
                                <span>Modern Lab</span>
                            </div>
                        </div>
                    </div>

                    {/* Appointment Form */}
                    <div className="lg:ml-auto w-full max-w-md animate-fade-in" style={{ animationDelay: "0.2s" }}>
                        <div className="glass-card p-8 rounded-3xl">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Book a Visit</h2>
                            <p className="text-gray-500 mb-6 text-sm">Schedule a checkup for your furry friend today.</p>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <Input
                                    placeholder="Your Name"
                                    {...register("name", { required: "Name is required" })}
                                    error={errors.name?.message}
                                />
                                <Input
                                    placeholder="Phone Number"
                                    {...register("phone", { required: "Phone is required" })}
                                    error={errors.phone?.message}
                                />
                                <Input
                                    placeholder="Email Address"
                                    type="email"
                                    {...register("email", { required: "Email is required" })}
                                    error={errors.email?.message}
                                />
                                <div className="group">
                                    <textarea
                                        className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none transition-all duration-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 h-32 resize-none"
                                        placeholder="Tell us about your pet..."
                                        {...register("message")}
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full"
                                    isLoading={isSubmitting}
                                >
                                    {isSubmitting ? "Sending..." : "Request Appointment"} <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                                {success && (
                                    <div className="bg-green-50 text-green-600 p-3 rounded-xl text-center text-sm font-medium animate-fade-in">
                                        Request sent! We&apos;ll contact you shortly.
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
