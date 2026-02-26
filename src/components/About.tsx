import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Target, Dumbbell, Coffee, Trophy, Flame, Snowflake, Waves, Gamepad2 } from "lucide-react";
import gymInterior from "@/assets/gym-interior.jpg";

const features = [
  { icon: Dumbbell, title: "International Equipment", desc: "Life Fitness & Hammer Strength" },
  { icon: Target, title: "Expert Trainers", desc: "6 certified trainers (3M, 3F)" },
  { icon: Trophy, title: "5,000 sq ft Space", desc: "Spacious workout floor" },
  { icon: Coffee, title: "In-house Café", desc: "Protein shakes & healthy meals" },
];

const amenities = [
  { icon: Flame, title: "Steam Bath" },
  { icon: Snowflake, title: "Ice Bath" },
  { icon: Waves, title: "Sauna" },
  { icon: Gamepad2, title: "PS5 Zone" },
  { icon: Trophy, title: "Pool Club" },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 bg-secondary overflow-hidden">
      <div className="section-container">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src={gymInterior}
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
            <p className="font-heading text-sm tracking-[0.3em] text-primary mb-2">WELCOME TO</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
              <span className="text-gradient-fire">BLOCKBUSTERS</span> GYM
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">Blockbusters Gym</strong>, located in Indore, is more than just a fitness center — it's a transformation hub where discipline meets dedication.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Every rep, every lift, every session... builds the strongest version of YOU.
              Join Indore's affordable-premium fitness destination and unlock results in as little as 3 months.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Starting at just <strong className="text-primary">₹15,000/year</strong>, get access to world-class equipment, expert trainers, and premium amenities.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((f, i) => (
                <div key={i} className="card-dark p-4">
                  <f.icon className="text-primary mb-2" size={24} />
                  <h4 className="font-heading text-sm font-bold text-foreground">{f.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {amenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-1.5 bg-card px-3 py-1.5 rounded-full border border-border">
                  <amenity.icon className="text-primary" size={14} />
                  <span className="text-xs text-muted-foreground">{amenity.title}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <Link to="/about" className="btn-fire rounded-sm">
                Learn More
              </Link>
              <Link to="/packages" className="btn-outline-fire rounded-sm">
                View Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
