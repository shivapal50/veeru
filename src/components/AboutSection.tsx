import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  { icon: "🌿", title: "Pure Veg", desc: "100% vegetarian, always." },
  { icon: "🔥", title: "Tandoor Fresh", desc: "Straight from the clay oven." },
  { icon: "⭐", title: "Delhi Famous", desc: "Loved across Geeta Colony & beyond." },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 lg:py-32 jali-pattern relative">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="text-primary">Story</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Nestled in the heart of <span className="text-secondary font-semibold">Pratap Vihar , Ghaziabad</span>,
            Veer Ji Malai Chaap Wale has been serving the most authentic Punjabi vegetarian street food
            for years. From our legendary <span className="text-primary font-semibold">Malai Chaap</span> to
            the crispiest <span className="text-primary font-semibold">Paneer Tikka</span>, every bite tells a story of passion,
            tradition, and pure desi flavors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              className="bg-card border border-border rounded-2xl p-8 text-center hover:border-primary/40 transition-all menu-card-glow"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <span className="text-5xl mb-4 block">{h.icon}</span>
              <h3 className="font-display text-xl font-bold text-secondary mb-2">{h.title}</h3>
              <p className="text-muted-foreground">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
