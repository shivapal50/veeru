import { motion } from "framer-motion";
import mascot from "@/assets/mascot.png";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden jali-pattern"
    >
      {/* Background glows */}
      <div className="absolute inset-0 fire-glow" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[280px] bg-primary/10 blur-[90px] rounded-full pointer-events-none" />

      {/* Floating ember particles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-primary/50 animate-ember-float"
          style={{
            left: `${10 + i * 12}%`,
            bottom: `${5 + (i % 4) * 15}%`,
            animationDelay: `${i * 0.7}s`,
            animationDuration: `${3 + i * 0.5}s`,
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-4 min-h-screen py-20">

          {/* ── LEFT: Text ── */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="inline-block bg-primary/15 border border-primary/30 text-primary text-xs font-medium px-4 py-1.5 rounded-full mb-5"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              🌿 100% Veg | Pure Punjabi Flavors
            </motion.span>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-5">
              <span className="text-primary">Veer Ji</span>
              <br />
              <span className="text-secondary">Malai Chaap</span>
              <br />
              <span className="text-foreground">Wale</span>
            </h1>

            <p className="text-muted-foreground text-lg sm:text-xl mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed">
              Delhi Ka Asli Swad — Since Years, Serving Smiles 😊
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10">
              <button
                onClick={() => scrollTo("menu")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm px-8 py-3.5 rounded-full transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
              >
                🍽️ Explore Menu
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-bold text-sm px-8 py-3.5 rounded-full transition-all hover:scale-105"
              >
                📍 Find Us
              </button>
            </div>

            <motion.div
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {[
                { value: "10+", label: "Years Legacy", color: "text-primary" },
                { value: "50K+", label: "Happy Customers", color: "text-secondary" },
                { value: "4.5★", label: "Google Rating", color: "text-primary" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="text-center px-5 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[100px]"
                >
                  <span className={`block font-display text-2xl font-bold ${stat.color}`}>
                    {stat.value}
                  </span>
                  <span className="text-muted-foreground text-xs mt-1 block">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Mascot + Floating Food Images ── */}
          <motion.div
            className="relative flex justify-center items-end h-full"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Glow behind mascot */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/20 blur-[70px] rounded-full pointer-events-none" />

            {/* ── Floating Food Image — LEFT BOTTOM ── */}
            <motion.div
              className="absolute bottom-16 -left-6 z-20"
              animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-2xl shadow-primary/20 ring-2 ring-primary/10">
                <img
                  src={gallery5}
                  alt="Grilled Chaap"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Label */}
              <div className="mt-2 bg-background/80 backdrop-blur-sm border border-primary/20 rounded-xl px-3 py-1 text-center">
                <span className="text-primary text-xs font-bold">Grilled Chaap</span>
              </div>
            </motion.div>

            {/* ── Floating Food Image — RIGHT TOP ── */}
            <motion.div
              className="absolute top-10 -right-4 z-20"
              animate={{ y: [0, 10, 0], rotate: [3, -3, 3] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-secondary/40 shadow-2xl shadow-secondary/20 ring-2 ring-secondary/10">
                <img
                  src={gallery6}
                  alt="Masala Chaap"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Label */}
              <div className="mt-2 bg-background/80 backdrop-blur-sm border border-secondary/20 rounded-xl px-3 py-1 text-center">
                <span className="text-secondary text-xs font-bold">Masala Chaap</span>
              </div>
            </motion.div>

            {/* Mascot */}
            <img
              src={mascot}
              alt="Veer Ji Mascot"
              className="relative z-10 h-[70vh] max-h-[560px] w-auto object-contain object-bottom drop-shadow-2xl"
            />

            {/* Ghaziabad Famous badge
            <motion.div
              className="absolute top-12 left-1/2 -translate-x-1/2 z-30 bg-primary text-primary-foreground text-xs font-bold px-4 py-2 rounded-full shadow-lg whitespace-nowrap"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              🔥 Ghaziabad Famous
            </motion.div> */}

            {/* Rating badge */}
            <motion.div
              className="absolute bottom-8 right-8 z-30 bg-secondary/90 backdrop-blur-sm text-secondary-foreground font-bold px-4 py-3 rounded-2xl shadow-xl border border-secondary/30"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            >
              <span className="block text-center text-xl leading-none">4.5★</span>
              <span className="block text-center text-xs opacity-80 mt-1">Google Rating</span>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;