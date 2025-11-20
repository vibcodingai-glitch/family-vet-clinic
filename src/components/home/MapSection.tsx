export default function MapSection() {
    return (
        <section className="h-96 w-full relative z-0">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.952912260219!2d3.3086783!3d6.5276389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8f0000000001%3A0x0!2zNsKwMzEnMzkuNSJOIDPCsDE4JzMxLjIiRQ!5e0!3m2!1sen!2sng!4v1635780000000!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) contrast(1.2) brightness(0.9)" }}
                allowFullScreen
                loading="lazy"
            ></iframe>
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl max-w-xs border border-white/50">
                <h3 className="font-bold text-gray-900 mb-2 text-lg">Visit Our Clinic</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                    7/9 biliaminu akinsanya Street off NNPC ilamose Ejigbo lagos
                </p>
                <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-primary-600 text-sm font-semibold hover:underline"
                >
                    Get Directions
                </a>
            </div>
        </section>
    );
}
