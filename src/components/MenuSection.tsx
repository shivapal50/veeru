import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import malaiChaap from "@/assets/malai-chaap.jpg";
import masalaChaap from "@/assets/masala-chaap.jpg";
import vegTikka from "@/assets/veg-tikka.jpg";
import paneerTikka from "@/assets/paneer-tikka.jpg";
import gravyChaap from "@/assets/gravy-chaap.jpg";
import paneerNaan from "@/assets/paneer-naan.jpg";
import roti from "@/assets/roti.jpg";
import tandooriRoti from "@/assets/tandoori-roti.jpg";

// ── PAGE 1: Front page (Page 2 in hand — Tandoori Chap, Paneer Tikka, Mushroom, Biryani)
const page1 = {
  title: "Veer Ji Malai Chaap Wale",
  subtitle: "100% Veg Family Restaurant",
  sections: [
    {
      name: "Tandoori Chap / Snacks",
      color: "bg-primary",
      items: [
        { name: "Malai Chap", half: 130, full: 220 },
        { name: "Afgani Chap", half: 130, full: 220 },
        { name: "Achari Chap", half: 140, full: 230 },
        { name: "Punjabi Malai Chap", half: 140, full: 230 },
        { name: "Punjabi Spicy Chap", half: 130, full: 220 },
        { name: "Lemon Garlic Chap", half: 140, full: 230 },
        { name: "Masala Chap", half: 130, full: 220 },
        { name: "Sunny Chap (Chatpati)", half: 130, full: 220 },
        { name: "Mia Chap (Spicy)", half: 130, full: 220 },
        { name: "Burz Chap (Spicy)", half: 130, full: 220 },
        { name: "Haryali Pudina Chap", half: 130, full: 220 },
        { name: "Stuffed Chap", half: 140, full: 240 },
        { name: "Veg Fish Tikka", half: 140, full: 230 },
        { name: "Kali Mirch Chap", half: 130, full: 220 },
        { name: "Tandoori Roasted Chap", half: 130, full: 220 },
        { name: "Veg Tandoori Leg Piece", half: 140, full: 240 },
        { name: "Tandoori Chap Platter", half: null, full: 300 },
      ],
    },
    {
      name: "Paneer Tikka / Snacks",
      color: "bg-secondary",
      items: [
        { name: "Paneer Tikka", half: 140, full: 250 },
        { name: "Achari Paneer Tikka", half: 150, full: 250 },
        { name: "Malai Paneer Tikka", half: 150, full: 250 },
        { name: "Hariyali Paneer Tikka", half: 150, full: 250 },
      ],
    },
    {
      name: "Mushroom Tikka / Snacks",
      color: "bg-primary",
      items: [
        { name: "Special Mushroom Tikka", half: 150, full: 250 },
        { name: "Achari Mushroom Tikka", half: 160, full: 260 },
        { name: "Malai Mushroom Tikka", half: 160, full: 260 },
        { name: "Tandoori Roasted Mushroom", half: 160, full: 260 },
      ],
    },
    {
      name: "Biryani",
      color: "bg-secondary",
      items: [
        { name: "Veg Biryani", half: 140, full: 250 },
        { name: "Veg Chicken Chap Biryani", half: 160, full: 270 },
        { name: "Veg Mutton Chap Biryani", half: 160, full: 270 },
        { name: "Veg Paneer Biryani", half: 160, full: 270 },
      ],
    },
  ],
};

// ── PAGE 2: Back page (Page 1 in hand — Gravy Chap, Paneer, Roti, Dal, Rolls, Mocktails)
const page2 = {
  title: "Gravy & Main Course",
  subtitle: "Fresh from the tandoor, straight to your plate 🔥",
  sections: [
    {
      name: "Special Gravy Chap / Main Course",
      color: "bg-primary",
      items: [
        { name: "Veg Black Mutton Chap Gravy", half: null, full: 225 },
        { name: "Veg Punjabi Kukkad Chap Gravy", half: null, full: 225 },
        { name: "Veg Tangri Chicken Chap Gravy", half: null, full: 225 },
        { name: "Veg Kathi Kebab Chap Gravy", half: null, full: 225 },
        { name: "Veg Chap Do Pyaza Gravy", half: null, full: 225 },
      ],
    },
    {
      name: "Gravy Chap / Main Course",
      color: "bg-secondary",
      items: [
        { name: "Veg Rara Chicken Chap", half: 210, full: 310 },
        { name: "Veg Rogan Josh Chap", half: 210, full: 310 },
        { name: "Veg Korma Chap Gravy", half: 210, full: 310 },
        { name: "Veg Mutton Gravy Chap", half: 210, full: 310 },
        { name: "Veg Butter Chicken Chap", half: 210, full: 310 },
        { name: "Veg Kadhai Chap Gravy", half: 210, full: 310 },
        { name: "Malai Chap Gravy", half: 210, full: 310 },
        { name: "Afgani Chap Gravy", half: 210, full: 310 },
        { name: "Tawa Chicken Chap", half: 210, full: 310 },
        { name: "Beli Chap Gravy", half: 210, full: 310 },
        { name: "Handi Chicken Chap Gravy", half: 210, full: 310 },
      ],
    },
    {
      name: "Gravy Paneer / Main Course",
      color: "bg-primary",
      items: [
        { name: "Veg Shahi Paneer", half: 210, full: 310 },
        { name: "Veg Korma Paneer", half: 210, full: 310 },
        { name: "Veg Kadhai Paneer Laabdar", half: 210, full: 310 },
        { name: "Veg Rogan Josh Paneer", half: 210, full: 310 },
        { name: "Veg Paneer Butter Masala", half: 210, full: 310 },
        { name: "Veg Punjabi Paneer Gravy", half: 210, full: 310 },
        { name: "Veg Matar Paneer", half: 210, full: 310 },
        { name: "Veg Paneer Do Pyaza", half: 225, full: 310 },
      ],
    },
    {
      name: "Roti / Naan",
      color: "bg-secondary",
      items: [
        { name: "Tandoori Roti", half: null, full: 10 },
        { name: "Tandoori Butter Roti", half: null, full: 13 },
        { name: "Plain Naan", half: null, full: 35 },
        { name: "Butter Naan", half: null, full: 40 },
        { name: "Garlic Naan", half: null, full: 45 },
        { name: "Onion Butter Naan", half: null, full: 45 },
        { name: "Stuff Naan", half: null, full: 60 },
        { name: "Paneer Naan", half: null, full: 60 },
        { name: "Alu Pyaza Parantha", half: null, full: 50 },
        { name: "Alu Stuffed Parantha", half: null, full: 50 },
        { name: "Missi Roti", half: null, full: 40 },
        { name: "Lachcha Parantha", half: null, full: 40 },
      ],
    },
    {
      name: "Dal",
      color: "bg-primary",
      items: [
        { name: "Dal Makhni", half: 210, full: null },
        { name: "Dal Fry Tadka", half: 210, full: null },
      ],
    },
    {
      name: "Veg Rumaali Rolls",
      color: "bg-secondary",
      items: [
        { name: "Malai Chap Roll", half: null, full: 150 },
        { name: "Afgani Chap Roll", half: null, full: 150 },
        { name: "Achari Chap Roll", half: null, full: 150 },
        { name: "Punjabi Spicy Chap Roll", half: null, full: 250 },
        { name: "Paneer Tikka Roll", half: null, full: 160 },
      ],
    },
    {
      name: "Mocktails / Shakes",
      color: "bg-primary",
      items: [
        { name: "Mint Mojito", half: null, full: 80 },
        { name: "Green Apple Mojito", half: null, full: 80 },
        { name: "Watermelon Mojito", half: null, full: 80 },
        { name: "Bluecrush Mojito", half: null, full: 80 },
        { name: "Cold Coffee", half: null, full: 90 },
        { name: "Chocolate Shake", half: null, full: 90 },
        { name: "Strawberry Shake", half: null, full: 90 },
      ],
    },
  ],
};

const pages = [page1, page2];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const } },
  exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const } }),
};

const MenuSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (i: number) => {
    setDirection(i > page ? 1 : -1);
    setPage(i);
  };

  const currentPage = pages[page];

  return (
    <section id="menu" className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 fire-glow opacity-50" />
      <div className="container mx-auto px-4 relative z-10" ref={ref}>

        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="text-primary">Menu</span>
          </h2>
          <p className="text-muted-foreground text-lg">Fresh from the tandoor, straight to your plate 🔥</p>
        </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Viewport */}
          <div className="overflow-hidden rounded-3xl border border-border shadow-2xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-card"
              >
                {/* Menu Page Header */}
                <div className="bg-gradient-to-r from-primary to-primary/80 px-8 py-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-black text-white">{currentPage.title}</h3>
                    <p className="text-white/80 text-sm mt-0.5">{currentPage.subtitle}</p>
                  </div>
                  <div className="text-right text-white/70 text-xs">
                    <span className="bg-white/20 rounded-full px-3 py-1 font-bold">
                      Page {page + 1} of {pages.length}
                    </span>
                  </div>
                </div>

                {/* Half / Full header */}
                <div className="grid grid-cols-[1fr_80px_80px] gap-2 px-8 py-2 bg-background/40 border-b border-border text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  <span>Item</span>
                  <span className="text-center text-secondary">Half</span>
                  <span className="text-center text-primary">Full</span>
                </div>

                {/* Sections */}
                <div className="divide-y divide-border/40 max-h-[65vh] overflow-y-auto custom-scroll">
                  {currentPage.sections.map((section) => (
                    <div key={section.name}>
                      {/* Section Header */}
                      <div className={`${section.color} px-8 py-2`}>
                        <span className="text-white font-display font-bold text-sm tracking-wide uppercase">
                          {section.name}
                        </span>
                      </div>

                      {/* Items */}
                      {section.items.map((item, idx) => (
                        <div
                          key={item.name}
                          className={`grid grid-cols-[1fr_80px_80px] gap-2 px-8 py-2.5 items-center
                            ${idx % 2 === 0 ? "bg-background/20" : "bg-background/5"}
                            hover:bg-primary/5 transition-colors`}
                        >
                          <span className="text-foreground text-sm font-medium">{item.name}</span>
                          <span className="text-center text-secondary font-bold text-sm">
                            {item.half ? `₹${item.half}` : "—"}
                          </span>
                          <span className="text-center text-primary font-bold text-sm">
                            {item.full ? `₹${item.full}` : "—"}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            {/* Left Arrow */}
            <button
              onClick={() => goTo(0)}
              disabled={page === 0}
              aria-label="Previous"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-card border border-primary/30 text-primary hover:bg-primary hover:text-white transition-all duration-200 hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {pages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Page ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === page ? "bg-primary w-6 h-2.5" : "bg-muted-foreground/40 w-2.5 h-2.5"
                  }`}
                />
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => goTo(1)}
              disabled={page === 1}
              aria-label="Next"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-card border border-primary/30 text-primary hover:bg-primary hover:text-white transition-all duration-200 hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default MenuSection;