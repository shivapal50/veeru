import mascot from "@/assets/mascot.png";

const Footer = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo — mascot poora dikhega, no crop */}
          <div className="flex items-center gap-3">
            <img
              src={mascot}
              alt="Veer Ji Mascot"
              className="h-16 w-auto object-contain drop-shadow-lg"
            />
            <div>
              <span className="font-display text-xl font-bold text-foreground block">
                Veer Ji <span className="text-primary">Malai Chaap</span> Wale
              </span>
              <span className="text-muted-foreground text-sm">Ghaziabad Ka Asli Swad</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex gap-6 flex-wrap justify-center">
            {["Home", "About", "Menu", "Gallery", "Reviews", "Contact"].map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(l.toLowerCase())}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            Made with ❤️ in Ghaziabad | © {new Date().getFullYear()} Veer Ji Malai Chaap Wale
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;