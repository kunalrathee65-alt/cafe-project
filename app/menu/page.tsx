"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../../components/CartProvider";

type MenuItem = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
};

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Cafe Latte",
    category: "COFFEE",
    description: "Smooth espresso with silky steamed milk.",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "COFFEE",
    description: "Rich espresso finished with creamy foam.",
    price: 219,
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "Americano",
    category: "COFFEE",
    description: "Bold espresso balanced with hot water.",
    price: 169,
    image:
      "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "Mocha",
    category: "COFFEE",
    description: "Espresso, chocolate and steamed milk.",
    price: 239,
    image:
      "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    name: "Masala Chai",
    category: "TEA",
    description: "Classic Indian tea with aromatic spices.",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    name: "Green Tea",
    category: "TEA",
    description: "Light, refreshing and naturally soothing.",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 7,
    name: "Iced Latte",
    category: "COLD DRINKS",
    description: "Chilled espresso with smooth cold milk.",
    price: 229,
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 8,
    name: "Cold Coffee",
    category: "COLD DRINKS",
    description: "Creamy chilled coffee served over ice.",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 9,
    name: "Chocolate Brownie",
    category: "SNACKS",
    description: "Warm, rich and fudgy chocolate brownie.",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 10,
    name: "Butter Croissant",
    category: "SNACKS",
    description: "Flaky, buttery and freshly baked.",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 11,
    name: "Cheese Sandwich",
    category: "SNACKS",
    description: "Toasted bread with creamy melted cheese.",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 12,
    name: "French Fries",
    category: "SNACKS",
    description: "Crispy golden fries with a light seasoning.",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
  },
];

const categories = [
  "ALL",
  "COFFEE",
  "TEA",
  "COLD DRINKS",
  "SNACKS",
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [addedItemId, setAddedItemId] = useState<number | null>(null);

  const { addToCart } = useCart();

  const filteredItems =
    activeCategory === "ALL"
      ? menuItems
      : menuItems.filter(
          (item) => item.category === activeCategory
        );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  const handleAddToCart = (item: MenuItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });

    setAddedItemId(item.id);

    setTimeout(() => {
      setAddedItemId(null);
    }, 1200);
  };

  return (
    <main className="relative min-h-screen bg-[#f7f3ed] text-[#2d241e]">

      {/* HEADER */}
      <header className="sticky top-0 z-[100] border-b border-[#ded5ca] bg-[#f7f3ed]">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">

          <Link
            href="/"
            className="relative z-[101] text-xl font-semibold tracking-[0.35em]"
          >
            BEAM
          </Link>

          <nav className="hidden items-center gap-8 text-sm md:flex">

            <Link
              href="/"
              className="relative z-[101] transition hover:opacity-60"
            >
              HOME
            </Link>

            <Link
              href="/menu"
              className="relative z-[101] font-semibold underline underline-offset-8"
            >
              MENU
            </Link>

            <Link
              href="/#location"
              className="relative z-[101] transition hover:opacity-60"
            >
              LOCATION
            </Link>

          </nav>

          <Link
            href="/cart"
            className="relative z-[101] touch-manipulation rounded-full border border-[#3a2417] px-5 py-2.5 text-sm font-medium transition hover:bg-[#3a2417] hover:text-white active:scale-95"
          >
            CART →
          </Link>

        </div>
      </header>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-10 pt-16 md:pt-24">

        <p className="mb-4 text-xs tracking-[0.4em] text-[#8b6f52]">
          BEAM & BREW
        </p>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              Good coffee.
              <br />
              Good moments.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#74675e]">
              Freshly brewed coffee, refreshing drinks and delicious
              bites, made for your little moments.
            </p>

          </div>

          <div className="text-sm text-[#74675e]">
            <span className="font-semibold text-[#2d241e]">
              {menuItems.length}
            </span>{" "}
            items on the menu
          </div>

        </div>

      </section>

      {/* CATEGORY FILTER */}
      <section className="relative z-[50] mx-auto max-w-6xl px-5 pb-10">

        <div
          className="flex gap-3 overflow-x-auto pb-3"
          style={{
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >

          {categories.map((category) => {

            const active = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`relative z-[60] touch-manipulation shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-medium tracking-[0.15em] transition active:scale-95 ${
                  active
                    ? "border-[#3a2417] bg-[#3a2417] text-white"
                    : "border-[#d8cec3] bg-white text-[#5e5148] hover:border-[#3a2417]"
                }`}
              >
                {category}
              </button>
            );

          })}

        </div>

      </section>

      {/* MENU GRID */}
      <section
        id="menu-items"
        className="relative z-10 mx-auto max-w-6xl px-5 pb-24"
      >

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {filteredItems.map((item) => (

            <article
              key={item.id}
              className="group relative z-10 overflow-hidden rounded-[28px] border border-[#e0d7ce] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* IMAGE */}
              <div className="relative h-64 overflow-hidden bg-[#e8e1d9]">

                <img
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  className="h-full w-full select-none object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] backdrop-blur">
                  {item.category}
                </div>

              </div>

              {/* CONTENT */}
              <div className="relative z-20 p-6">

                <div className="flex items-start justify-between gap-4">

                  <h2 className="text-xl font-semibold">
                    {item.name}
                  </h2>

                  <p className="whitespace-nowrap text-lg font-semibold">
                    ₹{item.price}
                  </p>

                </div>

                <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#81756d]">
                  {item.description}
                </p>

                {/* ADD TO CART */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  className={`relative z-[70] mt-6 w-full cursor-pointer touch-manipulation rounded-full px-5 py-3.5 text-sm font-semibold text-white transition active:scale-[0.98] ${
                    addedItemId === item.id
                      ? "bg-[#5b7652]"
                      : "bg-[#3a2417] hover:bg-[#24150e]"
                  }`}
                >
                  {addedItemId === item.id
                    ? "✓ Added to Cart"
                    : "Add to Cart +"}
                </button>

              </div>

            </article>

          ))}

        </div>

        {filteredItems.length === 0 && (
          <div className="rounded-3xl bg-white p-12 text-center">
            <p className="text-lg font-medium">
              No items found.
            </p>
          </div>
        )}

      </section>

      {/* BOTTOM CTA */}
      <section className="relative z-10 border-t border-[#ded5ca] bg-[#2d241e] px-5 py-20 text-white">

        <div className="mx-auto max-w-5xl text-center">

          <p className="text-xs tracking-[0.35em] text-[#c9b9a9]">
            YOUR NEXT COFFEE
          </p>

          <h2 className="mt-4 text-4xl font-semibold md:text-6xl">
            Ready for a little moment?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#cfc4ba]">
            Choose your favourites and place your order directly
            through WhatsApp.
          </p>

          <Link
            href="/cart"
            className="relative z-[50] mt-8 inline-flex touch-manipulation rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#2d241e] transition hover:bg-[#eee7df] active:scale-95"
          >
            View Cart →
          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="relative z-10 bg-[#2d241e] px-5 pb-8 text-center text-xs text-[#a99c91]">
        © 2026 Beam & Brew. Crafted with care.
      </footer>

    </main>
  );
}