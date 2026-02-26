import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    text: "Lost 20kg in 6 months! The trainers at Blockbusters Gym changed my life. The personal attention to diet and workout plan made all the difference.",
    rating: 5,
  },
  {
    name: "Sneha Patel",
    text: "Best gym in Indore, hands down. The atmosphere is so motivating, and the equipment is top-notch. I've never felt more confident in my body.",
    rating: 5,
  },
  {
    name: "Amit Kumar",
    text: "From skinny to strong — my transformation journey at Blockbusters Gym has been incredible. The trainers push you just the right amount.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary overflow-hidden">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="font-heading text-sm tracking-[0.3em] text-primary mb-2">REVIEWS</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            CLIENT <span className="text-gradient-fire">TESTIMONIALS</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="card-dark p-8 md:p-12 text-center"
          >
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={18} className="text-primary fill-primary" />
              ))}
            </div>
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-6 italic">
              "{testimonials[current].text}"
            </p>
            <p className="font-heading text-primary tracking-wider">
              {testimonials[current].name}
            </p>
          </motion.div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-muted"
                    }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
