import { Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export default function TopBar() {
    return (
        <div className="bg-primary-900 text-white py-2 text-sm hidden md:block">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                        <Phone size={16} />
                        <span>0816.348.6169</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <MapPin size={16} />
                        <span>7/9 biliaminu akinsanya Street off NNPC ilamose Ejigbo lagos</span>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <a href="#" className="hover:text-primary-200 transition-colors">
                        <Facebook size={16} />
                    </a>
                    <a href="#" className="hover:text-primary-200 transition-colors">
                        <Instagram size={16} />
                    </a>
                    <a href="#" className="hover:text-primary-200 transition-colors">
                        <Twitter size={16} />
                    </a>
                </div>
            </div>
        </div>
    );
}
