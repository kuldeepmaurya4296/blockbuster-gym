import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Send } from "lucide-react";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const contactSchema = z.object({
    name: z.string().trim().min(1, "Name is required").max(100),
    phone: z.string().trim().min(10, "Valid phone number required").max(15),
    goal: z.string().trim().min(1, "Select a goal"),
    message: z.string().trim().max(500).optional(),
});

const ContactPage = () => {
    const [form, setForm] = useState({ name: "", phone: "", goal: "", message: "" });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const result = contactSchema.safeParse(form);
        if (!result.success) {
            const fieldErrors: Record<string, string> = {};
            result.error.errors.forEach((err) => {
                if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
            });
            setErrors(fieldErrors);
            return;
        }
        setErrors({});
        setSubmitted(true);
    };

    const phoneNumber = "+91 94253 11289";
    const cleanTel = phoneNumber.replace(/\D/g, "");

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
                        GET IN TOUCH
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4"
                    >
                        START YOUR <span className="text-gradient-fire">JOURNEY</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl mx-auto"
                    >
                        Ready to transform your fitness? Get in touch with us today!
                    </motion.p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 md:py-32 bg-background">
                <div className="section-container">
                    <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            {submitted ? (
                                <div className="card-dark p-12 text-center">
                                    <div className="text-4xl mb-4">🔥</div>
                                    <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                                    <p className="text-muted-foreground">We'll get back to you soon. Your transformation starts now!</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            className="w-full bg-card border border-border rounded px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                                        />
                                        {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            value={form.phone}
                                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                            className="w-full bg-card border border-border rounded px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                                        />
                                        {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                                    </div>
                                    <div>
                                        <select
                                            value={form.goal}
                                            onChange={(e) => setForm({ ...form, goal: e.target.value })}
                                            className="w-full bg-card border border-border rounded px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                                        >
                                            <option value="">Select Your Goal</option>
                                            <option value="weight-loss">Weight Loss</option>
                                            <option value="muscle-gain">Muscle Gain</option>
                                            <option value="transformation">Body Transformation</option>
                                            <option value="general">General Fitness</option>
                                        </select>
                                        {errors.goal && <p className="text-destructive text-xs mt-1">{errors.goal}</p>}
                                    </div>
                                    <div>
                                        <textarea
                                            placeholder="Message (optional)"
                                            rows={3}
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            className="w-full bg-card border border-border rounded px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                                        />
                                    </div>
                                    <button type="submit" className="btn-fire rounded w-full flex items-center justify-center gap-2">
                                        <Send size={16} /> Send Message
                                    </button>
                                </form>
                            )}
                        </motion.div>

                        {/* Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="card-dark p-6">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-primary shrink-0 mt-1" size={20} />
                                    <div>
                                        <h4 className="font-heading text-foreground font-bold">Location</h4>
                                        <p className="text-muted-foreground text-sm">Blockbusters Gym, Kanadia Rd, above ushatul super market, Telephone Nagar, Indore, Madhya Pradesh 452018</p>
                                    </div>
                                </div>
                            </div>

                            <div className="card-dark p-6">
                                <div className="flex items-start gap-4">
                                    <Phone className="text-primary shrink-0 mt-1" size={20} />
                                    <div>
                                        <h4 className="font-heading text-foreground font-bold">Contact</h4>
                                        <a href={`tel:${cleanTel}`} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                                            {phoneNumber}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="card-dark overflow-hidden rounded-lg aspect-video bg-secondary flex items-center justify-center">
                                <a
                                    href="https://www.google.com/maps/place/Blockbusters+gym%7CGym+in+Indore%7CFitness+Center+Near+Me%7CWeight+Loss+Gym+%7CPersonal+Training+Gym%7CBest+Gym+near+Bengali+Square,+square,+Kanadia+Rd,+above+ushatul+super+market,+Telephone+Nagar,+Indore,+Madhya+Pradesh+452018/data=!4m2!3m1!1s0x3962e3bdd76fffdd:0xeaa6281aba65db91?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI1LjQ3LjgYACCIJyp-LDk0MjY3NzI3LDk0Mjc1NDA3LDk0MjkyMTk1LDk0Mjk5NTMyLDk0Mjg0NDYzLDk0MjgwNTc2LDk0MjA3Mzk0LDk0MjA3NTA2LDk0MjA4NTA2LDk0MjE4NjUzLDk0MjI5ODM5LDk0Mjc1MTY4LDk0Mjc5NjE5LDk0MjYyNzM5QgJJTg%3D%3D&skid=db388370-3c2f-4d0a-a1f2-2614c310951b&g_st=aw"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-center hover:opacity-80 transition-opacity"
                                >
                                    <MapPin className="mx-auto text-primary mb-2" size={32} />
                                    <p className="text-muted-foreground">View on Google Maps</p>
                                    <p className="text-muted-foreground text-xs mt-1">Blockbusters Gym, Indore</p>
                                </a>
                            </div>

                            {/* WhatsApp & Call */}
                            <div className="flex gap-4">
                                <a
                                    href={`https://wa.me/${cleanTel}?text=${encodeURIComponent("Hi! I'm interested in joining Blockbusters Gym. Can you share more details?")}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-fire rounded flex-1 text-center text-sm py-3"
                                >
                                    WhatsApp Us
                                </a>
                                <a
                                    href={`tel:${cleanTel}`}
                                    className="btn-outline-fire rounded flex-1 text-center text-sm py-3"
                                >
                                    Call Now
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default ContactPage;
