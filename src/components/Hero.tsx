import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, Flame, Users, Dumbbell } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";

const Hero = () => {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 500], [0, 150]);
  const yContent = useTransform(scrollY, [0, 500], [0, -50]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const headingWords = "BLOCKBUSTERS".split("");

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <motion.div
        className="absolute inset-0"
        style={{ y: yBg }}
      >
        <img
          src={heroImg}
          alt="Blockbusters Gym interior with premium equipment"
          className="w-full h-full object-cover scale-[1.3]"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/50" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 section-container text-center pt-20"
        style={{ y: yContent, opacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-heading text-sm md:text-base tracking-[0.3em] text-primary mb-4"
        >
          INDORE'S #1 FITNESS DESTINATION
        </motion.p>

        <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-2 flex justify-center flex-wrap gap-x-2">
          {headingWords.map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.4 + i * 0.05, duration: 0.8, ease: "easeOut" }}
              className="text-gradient-fire inline-block"
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
        >
          <span className="text-foreground">GYM</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
        >
          <p className="font-heading text-lg md:text-2xl text-muted-foreground tracking-wider mb-4">
            TRANSFORM YOUR FITNESS — <span className="text-primary">FASTER THAN EVER</span>
          </p>

          <p className="text-muted-foreground mb-10 max-w-2xl mx-auto">
            Every rep, every lift, every session... builds the strongest version of YOU.
            Join Indore's affordable-premium fitness destination and unlock results in as little as 3 months.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/packages" className="btn-fire rounded-sm">
              Join Now - ₹15,000/year
            </Link>
            <Link to="/contact" className="btn-outline-fire rounded-sm">
              Book Free Trial
            </Link>
          </div>
        </motion.div>

        {/* Key Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="mt-16 flex flex-wrap justify-center gap-6 md:gap-12"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Dumbbell className="text-primary" size={24} />
            </div>
            <div className="text-left">
              <div className="font-heading text-xl font-bold text-foreground">₹15,000</div>
              <div className="text-xs text-muted-foreground">per year</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Users className="text-primary" size={24} />
            </div>
            <div className="text-left">
              <div className="font-heading text-xl font-bold text-foreground">6</div>
              <div className="text-xs text-muted-foreground">Expert Trainers</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Flame className="text-primary" size={24} />
            </div>
            <div className="text-left">
              <div className="font-heading text-xl font-bold text-foreground">5,000</div>
              <div className="text-xs text-muted-foreground">sq ft</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{ opacity }}
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
};

export default Hero;
