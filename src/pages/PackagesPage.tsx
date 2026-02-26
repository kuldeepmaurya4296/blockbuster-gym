import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const plans = [
    {
        name: "Monthly",
        price: "₹2,000",
        period: "/month",
        features: ["Full Gym Access", "Locker Room", "Free WiFi", "Basic Guidance"],
        popular: false,
    },
    {
        name: "Quarterly",
        price: "₹5,000",
        period: "/3 months",
        features: ["Full Gym Access", "Locker Room", "Diet Plan", "Trainer Support", "Progress Tracking"],
        popular: false,
    },
    {
        name: "Half-Yearly",
        price: "₹9,000",
        period: "/6 months",
        features: ["Full Gym Access", "Personal Training", "Diet Plan", "Body Analysis", "Priority Support"],
        popular: false,
    },
    {
        name: "Yearly",
        price: "₹15,000",
        period: "/year",
        features: ["Unlimited Access", "Personal Training", "Custom Diet Plan", "Body Transformation", "Free Supplements Guide", "Priority Support", "Steam & Sauna Access"],
        popular: true,
    },
];

const PackagesPage = () => {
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
                        MEMBERSHIP PLANS
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4"
                    >
                        CHOOSE YOUR <span className="text-gradient-fire">PLAN</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl mx-auto"
                    >
                        Flexible plans to match your fitness goals. Start transforming today!
                    </motion.p>
                </div>
            </section>

            {/* Packages Grid */}
            <section className="py-20 md:py-32 bg-background">
                <div className="section-container">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {plans.map((plan, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`card-dark p-6 flex flex-col relative ${plan.popular ? "border-primary animate-pulse-glow" : ""}`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 btn-fire text-xs px-4 py-1 rounded-full flex items-center gap-1">
                                        <Star size={12} /> BEST VALUE
                                    </div>
                                )}
                                <h3 className="font-heading text-xl font-bold text-foreground mb-1 mt-2">{plan.name}</h3>
                                <div className="mb-4">
                                    <span className="font-heading text-3xl font-bold text-gradient-fire">{plan.price}</span>
                                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                                </div>
                                <ul className="flex-1 space-y-2 mb-6">
                                    {plan.features.map((f, j) => (
                                        <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Check size={14} className="text-primary shrink-0" /> {f}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href="/contact"
                                    className={plan.popular ? "btn-fire rounded text-sm py-3 text-center" : "btn-outline-fire rounded text-sm py-3 text-center"}
                                >
                                    Join Now
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-secondary">
                <div className="section-container">
                    <div className="text-center mb-12">
                        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
                            WHY CHOOSE <span className="text-gradient-fire">BLOCKBUSTERS</span>
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="card-dark p-8 text-center"
                        >
                            <div className="text-4xl mb-4">💪</div>
                            <h3 className="font-heading text-xl font-bold text-foreground mb-2">Expert Trainers</h3>
                            <p className="text-muted-foreground">6 certified trainers (3 male, 3 female) dedicated to your transformation</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="card-dark p-8 text-center"
                        >
                            <div className="text-4xl mb-4">🏋️</div>
                            <h3 className="font-heading text-xl font-bold text-foreground mb-2">Premium Equipment</h3>
                            <p className="text-muted-foreground">Life Fitness & Hammer Strength international machines</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="card-dark p-8 text-center"
                        >
                            <div className="text-4xl mb-4">♨️</div>
                            <h3 className="font-heading text-xl font-bold text-foreground mb-2">Recovery Facilities</h3>
                            <p className="text-muted-foreground">Steam, Sauna & Ice Bath for optimal recovery</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default PackagesPage;
