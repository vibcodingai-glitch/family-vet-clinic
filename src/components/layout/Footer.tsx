import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Stethoscope } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer id="contact" className="bg-slate-900 text-slate-300 pt-20 pb-24 md:pb-10">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-white">
                            <div className="bg-primary-600 p-2 rounded-lg text-white">
                                <Stethoscope size={24} />
                            </div>
                            <span>FamilyVet</span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed">
                            Providing compassionate and professional veterinary care for your beloved pets. We treat them like family.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><a href="#home" className="hover:text-primary-400 transition-colors">Home</a></li>
                            <li><a href="#services" className="hover:text-primary-400 transition-colors">Services</a></li>
                            <li><a href="#testimonials" className="hover:text-primary-400 transition-colors">Testimonials</a></li>
                            <li><a href="#contact" className="hover:text-primary-400 transition-colors">Book Appointment</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Contact Info</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin size={20} className="mt-1 flex-shrink-0 text-primary-500" />
                                <span>7/9 biliaminu akinsanya Street off NNPC ilamose Ejigbo lagos</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={20} className="text-primary-500" />
                                <a href="tel:08163486169" className="hover:text-white transition-colors">0816.348.6169</a>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={20} className="text-primary-500" />
                                <a href="mailto:info@familyvet.com" className="hover:text-white transition-colors">info@familyvet.com</a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Opening Hours</h4>
                        <ul className="space-y-3">
                            <li className="flex justify-between border-b border-slate-800 pb-2">
                                <span>Mon - Fri</span>
                                <span className="text-white font-medium">8:00 AM - 6:00 PM</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-800 pb-2">
                                <span>Saturday</span>
                                <span className="text-white font-medium">9:00 AM - 4:00 PM</span>
                            </li>
                            <li className="flex justify-between pb-2">
                                <span>Sunday</span>
                                <span className="text-primary-400 font-medium">Closed</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Family Vet Clinic. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
