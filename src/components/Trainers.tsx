import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";

const trainers = [
  {
    name: "Amit Sharma",
    role: "Head Trainer (Male)",
    specialization: "Strength Training, Bodybuilding",
    image: trainer1,
    instagram: "#",
  },
  {
    name: "Priya Singh",
    role: "Head Trainer (Female)",
    specialization: "Yoga, Pilates, Flexibility",
    image: trainer2,
    instagram: "#",
  },
];

const Trainers = () => {
  return (
    <section id="trainers" className="py-20 md:py-32 bg-secondary overflow-hidden">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.3em] text-primary mb-2">OUR TEAM</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            EXPERT <span className="text-gradient-fire">TRAINERS</span>
          </h2>
          <p className="text-muted-foreground mt-4">6 certified trainers (3 male, 3 female)</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {trainers.map((trainer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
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

        <div className="text-center mt-12">
          <Link to="/trainers" className="btn-outline-fire rounded-sm">
            View All Trainers
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Trainers;
