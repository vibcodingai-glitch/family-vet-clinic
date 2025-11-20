import { Phone } from "lucide-react";

export default function StickyBottomBar() {
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-primary-900 text-white py-4 px-4 z-50 md:hidden">
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-xs text-primary-200 uppercase font-semibold tracking-wider">
                        Emergency?
                    </p>
                    <p className="font-bold text-lg">Call to make an appointment</p>
                </div>
                <a
                    href="tel:08163486169"
                    className="bg-white text-primary-900 px-6 py-2 rounded-full font-bold flex items-center space-x-2 hover:bg-gray-100 transition-colors"
                >
                    <Phone size={18} />
                    <span>Call Now</span>
                </a>
            </div>
        </div>
    );
}
