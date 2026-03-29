import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-20 lg:py-32 jali-pattern">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Find <span className="text-primary">Us</span>
          </h2>
          <p className="text-muted-foreground text-lg">Come taste the magic! 📍</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-primary mb-4">📍 Address</h3>
              <p className="text-foreground/90">Block M, MS-59, Sector 12, Block M, Pratap Vihar, Ghaziabad, Uttar Pradesh 201009</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-primary mb-4">📞 Phone</h3>
              <a href="tel:08506090722" className="text-foreground/90 hover:text-primary transition-colors">085060 90722</a>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-primary mb-4">🕐 Timings</h3>
              <p className="text-foreground/90">Open · Closes 11 PM</p>
              <p className="text-secondary font-semibold mt-1">Open All Days</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-primary mb-4">🍽️ Services</h3>
              <div className="flex flex-wrap gap-3">
                <span className="bg-primary/10 text-primary text-sm px-3 py-1 rounded-full">✅ Dine-in</span>
                <span className="bg-primary/10 text-primary text-sm px-3 py-1 rounded-full">✅ Drive-through</span>
                <span className="bg-primary/10 text-primary text-sm px-3 py-1 rounded-full">✅ Delivery</span>
              </div>
              <p className="text-muted-foreground text-sm mt-2">₹200–400 per person</p>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            className="rounded-2xl overflow-hidden border border-border h-80 lg:h-auto"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Veer+Ji+Malai+Chaap+Wale,Pratap+Vihar,Ghaziabad&zoom=16"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Veer Ji Malai Chaap Wale Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
