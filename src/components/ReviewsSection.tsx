import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Pencil, Trash2, X, Check, ChevronLeft, ChevronRight } from "lucide-react";

interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
}

const defaultReviews: Review[] = [
  { id: "1", name: "Rahul Sharma", text: "Best malai chaap in Delhi! The taste is unmatched. Been coming here for years and it never disappoints. 🔥", rating: 5 },
  { id: "2", name: "Priya Gupta", text: "Amazing paneer tikka and the staff is so friendly. The whole vibe of this place is incredible. Must visit!", rating: 5 },
  { id: "3", name: "Amit Verma", text: "Gravy chaap is to die for! Authentic Punjabi flavors. My family's favorite spot in Geeta Colony. ❤️", rating: 5 },
];

const Stars = ({ count, interactive = false, onRate }: { count: number; interactive?: boolean; onRate?: (n: number) => void }) => (
  <div className="flex gap-1 mb-3">
    {[1, 2, 3, 4, 5].map((i) => (
      <span
        key={i}
        onClick={() => interactive && onRate?.(i)}
        className={`text-xl transition-transform ${i <= count ? "text-secondary" : "text-muted-foreground/30"} ${interactive ? "cursor-pointer hover:scale-125" : ""}`}
      >★</span>
    ))}
  </div>
);

const CARDS_PER_PAGE = 3;

const ReviewsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const stored = localStorage.getItem("veerji_reviews");
      return stored ? JSON.parse(stored) : defaultReviews;
    } catch { return defaultReviews; }
  });

  const [page, setPage] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", text: "", rating: 5 });
  const [errors, setErrors] = useState<{ name?: string; text?: string }>({});

  const totalPages = Math.ceil(reviews.length / CARDS_PER_PAGE);
  const visibleReviews = reviews.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE);

  useEffect(() => {
    localStorage.setItem("veerji_reviews", JSON.stringify(reviews));
    if (page >= Math.ceil(reviews.length / CARDS_PER_PAGE)) {
      setPage(Math.max(0, Math.ceil(reviews.length / CARDS_PER_PAGE) - 1));
    }
  }, [reviews]);

  const validate = () => {
    const e: { name?: string; text?: string } = {};
    if (!form.name.trim()) e.name = "Name is required!";
    if (!form.text.trim()) e.text = "Review is required!";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const openAdd = () => { setForm({ name: "", text: "", rating: 5 }); setEditingId(null); setErrors({}); setShowForm(true); };
  const openEdit = (r: Review) => { setForm({ name: r.name, text: r.text, rating: r.rating }); setEditingId(r.id); setErrors({}); setShowForm(true); };

  const handleSubmit = () => {
    if (!validate()) return;
    if (editingId) {
      setReviews((prev) => prev.map((r) => (r.id === editingId ? { ...r, ...form } : r)));
    } else {
      const newReviews = [...reviews, { id: Date.now().toString(), ...form }];
      setReviews(newReviews);
      setPage(Math.floor(newReviews.length / CARDS_PER_PAGE));
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => setReviews((prev) => prev.filter((r) => r.id !== id));

  return (
    <section id="reviews" className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 fire-glow opacity-30" />
      <div className="container mx-auto px-4 relative z-10" ref={ref}>

        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            What People <span className="text-primary">Say</span>
          </h2>
          <p className="text-muted-foreground text-lg">Love from our customers 💛</p>
        </motion.div>

        {/* Slider Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {visibleReviews.map((r) => (
              <div key={r.id} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-all relative group">
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(r)} className="p-1.5 rounded-lg bg-primary/10 hover:bg-primary/30 text-primary transition-colors">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => handleDelete(r.id)} className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/30 text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
                <Stars count={r.rating} />
                <p className="text-foreground/90 mb-4 italic">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    {r.name[0].toUpperCase()}
                  </div>
                  <span className="font-semibold text-foreground">{r.name}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Prev / Dots / Next */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mb-10">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="p-2 rounded-full bg-primary/20 hover:bg-primary/40 text-primary disabled:opacity-30 transition-all"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${page === i ? "bg-primary w-6" : "bg-border w-2.5 hover:bg-primary/50"}`}
                />
              ))}
            </div>

            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="p-2 rounded-full bg-primary/20 hover:bg-primary/40 text-primary disabled:opacity-30 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* Add Review Button */}
        <div className="flex justify-center">
          <button
            onClick={openAdd}
            className="px-8 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary/80 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
          >
            + Add Review
          </button>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showForm && (
          <>
            <motion.div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowForm(false)} />
            <motion.div className="fixed inset-0 z-50 flex items-center justify-center px-4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: "spring", damping: 20 }}>
              <div className="bg-card border border-border rounded-2xl p-8 w-full max-w-md shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {editingId ? "Edit Review ✏️" : "Write a Review 🌟"}
                  </h3>
                  <button onClick={() => setShowForm(false)} className="p-2 rounded-lg hover:bg-border transition-colors text-muted-foreground">
                    <X size={18} />
                  </button>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground/80 mb-1">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground/80 mb-1">Rating</label>
                  <Stars count={form.rating} interactive onRate={(n) => setForm({ ...form, rating: n })} />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground/80 mb-1">Review</label>
                  <textarea
                    value={form.text}
                    onChange={(e) => setForm({ ...form, text: e.target.value })}
                    placeholder="Write your review..."
                    rows={4}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                  {errors.text && <p className="text-red-400 text-xs mt-1">{errors.text}</p>}
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-xl border border-border text-muted-foreground hover:bg-border/50 transition-colors font-medium">
                    Cancel
                  </button>
                  <button onClick={handleSubmit} className="flex-1 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/80 transition-all flex items-center justify-center gap-2">
                    <Check size={16} />
                    {editingId ? "Update" : "Submit"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ReviewsSection;