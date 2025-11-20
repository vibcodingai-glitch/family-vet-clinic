import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Dog Owner",
        image: "/images/reviews/ayo-ogunseinde-6W4F62sN_yI-unsplash.jpg",
        content: "The best vet clinic in Ejigbo! They took such good care of my German Shepherd during his surgery. Highly recommended.",
    },
    {
        name: "Michael Okonkwo",
        role: "Cat Owner",
        image: "/images/reviews/brooke-cagle-oTweoxMKdkA-unsplash.jpg",
        content: "Very professional and clean environment. The doctors are knowledgeable and truly care about the animals.",
    },
    {
        name: "Grace Adebayo",
        role: "Dog Owner",
        image: "/images/reviews/linkedin-sales-solutions-pAtA8xe_iVM-unsplash.jpg",
        content: "I've been bringing my dogs here for years. The grooming service is excellent and the staff is always friendly.",
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
                    <div>
                        <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">Testimonials</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
                            Loved by Pets,<br />Trusted by Owners
                        </h2>
                        <p className="text-lg text-gray-500">
                            Don&apos;t just take our word for it. Here&apos;s what pet owners in our community have to say about our services.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-secondary-50 p-6 rounded-2xl flex-1 text-center">
                            <h3 className="text-4xl font-bold text-primary-600 mb-2">500+</h3>
                            <p className="text-gray-600 font-medium">Happy Clients</p>
                        </div>
                        <div className="bg-secondary-50 p-6 rounded-2xl flex-1 text-center">
                            <h3 className="text-4xl font-bold text-primary-600 mb-2">4.9</h3>
                            <p className="text-gray-600 font-medium">Average Rating</p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            <div className="flex text-yellow-400 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                &quot;{testimonial.content}&quot;
                            </p>
                            <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                                <div className="relative w-12 h-12 flex-shrink-0">
                                    <Image
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        fill
                                        className="rounded-full object-cover ring-2 ring-primary-100"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
