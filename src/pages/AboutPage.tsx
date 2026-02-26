import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Dumbbell, Coffee, Trophy, Flame, Snowflake, Waves } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const features = [
    { icon: Dumbbell, title: "International Equipment", desc: "Life Fitness & Hammer Strength machines" },
    { icon: Target, title: "Expert Trainers", desc: "6 certified trainers (3 male, 3 female)" },
    { icon: Trophy, title: "5,000 sq ft Space", desc: "Spacious workout floor" },
    { icon: Coffee, title: "In-house Café", desc: "Protein shakes, healthy meals & fresh juices" },
];

const amenities = [
    { icon: Flame, title: "Steam Bath" },
    { icon: Snowflake, title: "Ice Bath" },
    { icon: Waves, title: "Sauna" },
];

const AboutPage = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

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
                        WHO WE ARE
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4"
                    >
                        ABOUT <span className="text-gradient-fire">BLOCKBUSTERS</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl mx-auto"
                    >
                        Transform your fitness - faster than ever - at Blockbusters Gym, Indore
                    </motion.p>
                </div>
            </section>

            {/* About Content */}
            <section ref={ref} className="py-20 md:py-32 bg-background">
                <div className="section-container">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7 }}
                            className="relative"
                        >
                            <img
                                src="/gallary1.jpg"
                                alt="Blockbusters Gym modern interior"
                                className="w-full rounded-lg"
                                loading="lazy"
                            />
                            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary rounded-lg -z-10" />
                        </motion.div>

                        {/* Text */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
                                MORE THAN A <span className="text-gradient-fire">GYM</span>
                            </h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                Blockbusters Gym, located in Indore, is more than just a fitness center — it's a transformation hub where discipline meets dedication.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-8">
                                Every rep, every lift, every session... builds the strongest version of YOU.
                                Join Indore's affordable-premium fitness destination and unlock results in as little as 3 months.
                            </p>

                            {/* Features Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {features.map((f, i) => (
                                    <div key={i} className="card-dark p-4">
                                        <f.icon className="text-primary mb-2" size={24} />
                                        <h4 className="font-heading text-sm font-bold text-foreground">{f.title}</h4>
                                        <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Amenities */}
                            <div>
                                <h4 className="font-heading text-sm tracking-wider text-foreground mb-3">AMENITIES</h4>
                                <div className="flex flex-wrap gap-3">
                                    {amenities.map((amenity, i) => (
                                        <div key={i} className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border border-border">
                                            <amenity.icon className="text-primary" size={18} />
                                            <span className="text-sm text-muted-foreground">{amenity.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Additional Features */}
            <section className="py-20 bg-secondary">
                <div className="section-container">
                    <div className="text-center mb-12">
                        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
                            EXTRA <span className="text-gradient-fire">FACILITIES</span>
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="card-dark p-8 text-center"
                        >
                            <div className="text-4xl mb-4">🎱</div>
                            <h3 className="font-heading text-xl font-bold text-foreground mb-2">Snooker & Pool Club</h3>
                            <p className="text-muted-foreground">Relax and unwind with friends at our exclusive snooker and pool club</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="card-dark p-8 text-center"
                        >
                            <div className="text-4xl mb-4">🎮</div>
                            <h3 className="font-heading text-xl font-bold text-foreground mb-2">PS5 Game Zone</h3>
                            <p className="text-muted-foreground">Unwind and have fun with the latest PlayStation 5 games</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default AboutPage;
