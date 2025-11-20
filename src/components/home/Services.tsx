import { Stethoscope, Syringe, Scissors, HeartPulse, Dog, Bone, ArrowRight } from "lucide-react";

const services = [
    {
        icon: Stethoscope,
        title: "General Checkup",
        price: "₦5,000",
        description: "Comprehensive health examination for your pet including weight check, temperature, and physical assessment.",
    },
    {
        icon: Syringe,
        title: "Vaccinations",
        price: "From ₦3,000",
        description: "Essential vaccines to protect your pet from common diseases. Rabies, Parvo, and Distemper shots available.",
    },
    {
        icon: Scissors,
        title: "Grooming",
        price: "From ₦4,000",
        description: "Professional grooming services including bathing, hair trimming, nail clipping, and ear cleaning.",
    },
    {
        icon: HeartPulse,
        title: "Surgery",
        price: "Consultation",
        description: "State-of-the-art surgical procedures performed by experienced veterinarians with modern equipment.",
    },
    {
        icon: Dog,
        title: "Dental Care",
        price: "From ₦8,000",
        description: "Teeth cleaning, polishing, and extractions to maintain your pet's oral health and fresh breath.",
    },
    {
        icon: Bone,
        title: "Pet Boarding",
        price: "₦3,000 / night",
        description: "Safe and comfortable accommodation for your pets when you travel. Daily exercise and feeding included.",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-secondary-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">Our Expertise</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
                        Premium Care Services
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        We offer a wide range of veterinary services to keep your pets healthy and happy. Transparent pricing for quality care.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
                        >
                            <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                                <service.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                {service.title}
                            </h3>
                            <p className="text-primary-600 font-bold text-lg mb-4">
                                {service.price}
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                {service.description}
                            </p>
                            <button className="flex items-center text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                                Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
