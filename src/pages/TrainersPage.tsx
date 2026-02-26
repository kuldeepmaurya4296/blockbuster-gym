import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const trainers = [
    {
        name: "Amit Sharma",
        role: "Head Trainer (Male)",
        specialization: "Strength Training, Bodybuilding",
        image: "/gallary2.jpg",
        instagram: "#",
    },
    {
        name: "Rajesh Kumar",
        role: "Senior Trainer (Male)",
        specialization: "Weight Loss, HIIT, Cardio",
        image: "/gallary3.jpg",
        instagram: "#",
    },
    {
        name: "Priya Singh",
        role: "Head Trainer (Female)",
        specialization: "Yoga, Pilates, Flexibility",
        image: "/gallary4.jpg",
        instagram: "#",
    },
    {
        name: "Anjali Patel",
        role: "Senior Trainer (Female)",
        specialization: "Fat Loss, Body Toning",
        image: "/gallary5.jpg",
        instagram: "#",
    },
    {
        name: "Vikram Rathore",
        role: "Trainer (Male)",
        specialization: "CrossFit, Functional Training",
        image: "/gallary6.jpg",
        instagram: "#",
    },
    {
        name: "Sonam Devi",
        role: "Trainer (Female)",
        specialization: "Aerobics, Zumba, Dance Fitness",
        image: "/gallary1.jpg",
        instagram: "#",
    },
];

const TrainersPage = () => {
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
                        OUR TEAM
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4"
                    >
                        EXPERT <span className="text-gradient-fire">TRAINERS</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl mx-auto"
                    >
                        Meet our team of 6 certified trainers (3 male, 3 female) dedicated to your transformation
                    </motion.p>
                </div>
            </section>

            {/* Trainers Grid */}
            <section className="py-20 md:py-32 bg-secondary">
                <div className="section-container">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {trainers.map((trainer, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="card-dark group overflow-hidden"
                            >
                                <div className="relative overflow-hidden aspect-[3/4]">
                                    <img
                                        src={trainer.image}
                                        alt={trainer.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                                    <a
                                        href={trainer.instagram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                                    >
                                        <Instagram size={18} />
                                    </a>
                                </div>
                                <div className="p-6">
                                    <h3 className="font-heading text-xl font-bold text-foreground">{trainer.name}</h3>
                                    <p className="text-primary text-sm font-heading tracking-wider">{trainer.role}</p>
                                    <p className="text-muted-foreground text-sm mt-2">{trainer.specialization}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trainer Stats */}
            <section className="py-20 bg-background">
                <div className="section-container">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="card-dark p-8"
                        >
                            <div className="text-4xl font-bold text-gradient-fire mb-2">6</div>
                            <div className="text-muted-foreground">Certified Trainers</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="card-dark p-8"
                        >
                            <div className="text-4xl font-bold text-gradient-fire mb-2">3</div>
                            <div className="text-muted-foreground">Male Trainers</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="card-dark p-8"
                        >
                            <div className="text-4xl font-bold text-gradient-fire mb-2">3</div>
                            <div className="text-muted-foreground">Female Trainers</div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default TrainersPage;
