import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";

const gallery = [
  { img: gallery1, name: "Thali Combo" },
  { img: gallery2, name: "Gravy Chaap & Masala" },
  { img: gallery3, name: "Malai Chaap Platter" },
  { img: gallery4, name: "Paneer Naan Combo" },
  { img: gallery5, name: "Paneer Tikka" },
  { img: gallery6, name: "Masala Chaap" },
  { img: gallery7, name: "Tandoori Chaap" },
  { img: gallery8, name: "Chaap & Tikki Combo" },
];

const VISIBLE = 3;
const totalPages = Math.ceil(gallery.length / VISIBLE);

// ✅ variants use karo — custom function directly nahi
const sliderVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-100%" : "100%",
    opacity: 0,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const GallerySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const prevPage = () => {
    setDirection(-1);
    setPage((p) => (p - 1 + totalPages) % totalPages);
  };

  const nextPage = () => {
    setDirection(1);
    setPage((p) => (p + 1) % totalPages);
  };

  const goTo = (i: number) => {
    setDirection(i > page ? 1 : -1);
    setPage(i);
  };

  const startIdx = page * VISIBLE;
  const visibleItems = gallery.slice(startIdx, startIdx + VISIBLE);
  const filledItems =
    visibleItems.length < VISIBLE
      ? [...visibleItems, ...gallery.slice(0, VISIBLE - visibleItems.length)]
      : visibleItems;

  return (
    <section id="gallery" className="py-20 lg:py-32 jali-pattern">
      <div className="container mx-auto px-4" ref={ref}>

        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Food <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-muted-foreground text-lg">A feast for the eyes 📸</p>
        </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {/* Viewport — overflow hidden clips the slide */}
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={sliderVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-3 gap-4"
              >
                {filledItems.map((item, pos) => (
                  <div
                    key={`${item.name}-${pos}`}
                    className="relative group overflow-hidden rounded-2xl cursor-pointer"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      width={512}
                      height={512}
                      className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="font-display text-lg font-bold text-primary">
                        {item.name}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">

            {/* Left Arrow */}
            <button
              onClick={prevPage}
              aria-label="Previous"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-card border border-primary/30 text-primary hover:bg-primary hover:text-white transition-all duration-200 hover:scale-110 shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Page ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === page
                      ? "bg-primary w-6 h-2.5"
                      : "bg-muted-foreground/40 w-2.5 h-2.5"
                  }`}
                />
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={nextPage}
              aria-label="Next"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-card border border-primary/30 text-primary hover:bg-primary hover:text-white transition-all duration-200 hover:scale-110 shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default GallerySection;