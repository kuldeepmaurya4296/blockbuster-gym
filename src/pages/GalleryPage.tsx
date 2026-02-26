import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// Using images from public folder
const images = [
    { src: "/gallary1.jpg", alt: "Gym Interior" },
    { src: "/gallary2.jpg", alt: "Workout Area" },
    { src: "/gallary3.jpg", alt: "Training Zone" },
    { src: "/gallary4.jpg", alt: "Equipment Section" },
    { src: "/gallary5.jpg", alt: "Cardio Area" },
    { src: "/gallary6.jpg", alt: "Free Weights" },
];

const GalleryPage = () => {
    const [selected, setSelected] = useState<number | null>(null);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selected !== null) {
            setSelected((selected + 1) % images.length);
        }
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selected !== null) {
            setSelected((selected - 1 + images.length) % images.length);
        }
    };

    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (selected === null) return;
            if (e.key === "ArrowRight") {
                setSelected((prev) => (prev !== null ? (prev + 1) % images.length : null));
            } else if (e.key === "ArrowLeft") {
                setSelected((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null));
            } else if (e.key === "Escape") {
                setSelected(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selected]);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Page Header */}
            <section className="pt-32 pb-16 bg-secondary">
                <div className="section-container text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-heading text-sm tracking-[0.3em] text-primary mb-2"
                    >
                        OUR SPACE
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4"
                    >
                        THE <span className="text-gradient-fire">GALLERY</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl mx-auto"
                    >
                        Take a visual tour of our state-of-the-art 5,000 sq ft facility
                    </motion.p>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-16 md:py-24 bg-background">
                <div className="section-container">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                        {images.map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="relative overflow-hidden rounded-lg cursor-pointer group aspect-square"
                                onClick={() => setSelected(i)}
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/50 transition-colors flex items-center justify-center">
                                    <ZoomIn className="text-foreground opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />

            {/* Fullscreen Lightbox with Navigation */}
            <AnimatePresence>
                {selected !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                        onClick={() => setSelected(null)}
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-4 right-4 text-white hover:text-primary transition-colors z-10"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelected(null);
                            }}
                        >
                            <X size={32} />
                        </button>

                        {/* Previous Button */}
                        <button
                            className="absolute left-4 md:left-8 text-white hover:text-primary transition-colors z-10"
                            onClick={prevImage}
                        >
                            <ChevronLeft size={48} />
                        </button>

                        {/* Next Button */}
                        <button
                            className="absolute right-4 md:right-8 text-white hover:text-primary transition-colors z-10"
                            onClick={nextImage}
                        >
                            <ChevronRight size={48} />
                        </button>

                        {/* Image Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm font-heading">
                            {selected + 1} / {images.length}
                        </div>

                        {/* Main Image */}
                        <motion.img
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            src={images[selected].src}
                            alt={images[selected].alt}
                            className="max-w-full max-h-[80vh] object-contain"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GalleryPage;
