import { useState, useRef } from "react";
import heroImage from "@/assets/hero-kebab.jpg";
import { menuItems, categoryLabels, type MenuItem } from "@/data/menu";
import { useCart } from "@/hooks/useCart";
import MenuCard from "@/components/MenuCard";
import ProductCustomizer from "@/components/ProductCustomizer";
import Cart from "@/components/Cart";
import OrderForm from "@/components/OrderForm";
import { MapPin, Clock, Phone as PhoneIcon } from "lucide-react";

const categories = ["kebab", "tacos", "burger", "assiette", "boisson", "dessert"] as const;

export default function Index() {
  const cart = useCart();
  const [customizing, setCustomizing] = useState<MenuItem | null>(null);
  const [showOrder, setShowOrder] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>("kebab");

  const handleAdd = (item: MenuItem) => {
    if (item.customizable) {
      setCustomizing(item);
    } else {
      cart.addItem(item);
    }
  };

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          <h1 className="text-2xl text-primary tracking-wider" style={{ fontFamily: "var(--font-display)" }}>
            🥙 LE HARRY'S
          </h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="hidden sm:flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 11h-23h</span>
            <span className="hidden sm:flex items-center gap-1"><PhoneIcon className="w-3.5 h-3.5" /> 02 35 38 44 01</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[400px] flex items-center justify-center overflow-hidden pt-14">
        <img src={heroImage} alt="Délicieux kebab" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="relative z-10 text-center px-4">
          <h2
            className="text-5xl sm:text-7xl md:text-8xl text-primary drop-shadow-lg leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            LE HARRY'S
          </h2>
          <p className="text-foreground/80 text-lg sm:text-xl mt-3 max-w-md mx-auto">
            Le meilleur kebab de la ville. Commandez en ligne, personnalisez votre repas !
          </p>
          <button
            onClick={scrollToMenu}
            className="mt-6 bg-primary text-primary-foreground font-bold px-8 py-3 rounded-full text-lg hover:brightness-110 transition-all active:scale-95"
            style={{ fontFamily: "var(--font-display)" }}
          >
            VOIR LE MENU 🍽️
          </button>
        </div>
      </section>

      {/* Info bar */}
      <div className="bg-card border-y border-border">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-6 px-4 py-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> 68 Rue Henri Messager, 76170 Lillebonne</span>
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> Ouvert tous les jours 11h - 23h</span>
          <span className="flex items-center gap-1.5"><PhoneIcon className="w-4 h-4 text-primary" /> 02 35 38 44 01</span>
        </div>
      </div>

      {/* Menu */}
      <div ref={menuRef} className="max-w-5xl mx-auto px-4 py-10">
        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                document.getElementById(`cat-${cat}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Menu sections */}
        {categories.map((cat) => {
          const items = menuItems.filter((m) => m.category === cat);
          return (
            <section key={cat} id={`cat-${cat}`} className="mb-10 scroll-mt-20">
              <h3 className="text-3xl text-primary mb-4" style={{ fontFamily: "var(--font-display)" }}>
                {categoryLabels[cat]}
              </h3>
              {cat === "kebab" || cat === "tacos" ? (
                <p className="text-sm text-accent mb-3 font-medium">✨ Cliquez sur + pour personnaliser vos ingrédients !</p>
              ) : null}
              <div className="space-y-2">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} onAdd={handleAdd} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 Le Harry's — Tous droits réservés</p>
        <p className="mt-1">Commande sur place uniquement • Paiement à la récupération</p>
      </footer>

      {/* Cart */}
      <Cart
        items={cart.items}
        total={cart.total}
        count={cart.count}
        onRemove={cart.removeItem}
        onClear={cart.clearCart}
        onOrder={() => setShowOrder(true)}
      />

      {/* Customizer modal */}
      {customizing && (
        <ProductCustomizer
          item={customizing}
          onConfirm={(selected) => {
            cart.addItem(customizing, selected);
            setCustomizing(null);
          }}
          onClose={() => setCustomizing(null)}
        />
      )}

      {/* Order form */}
      {showOrder && (
        <OrderForm
          items={cart.items}
          total={cart.total}
          onClose={() => setShowOrder(false)}
          onConfirm={() => {
            cart.clearCart();
            setShowOrder(false);
          }}
        />
      )}
    </div>
  );
}
