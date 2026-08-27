"use client";

import Link from "next/link";

const WHATSAPP_NUMBER = "917404058425";

export default function HomePage() {
  const orderOnWhatsApp = () => {
    const message =
      "Hello Beam & Brew, I want to place an order. Please share today's menu and availability.";

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main className="min-h-screen bg-[#11100e] text-white">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <nav className="flex items-center justify-between">
            <Link
              href="/"
              className="text-xl font-semibold tracking-[0.35em]"
            >
              BEAM
            </Link>

            <div className="hidden items-center gap-10 text-sm tracking-wide md:flex">
              <Link
                href="/"
                className="text-white transition hover:text-[#c9b8a3]"
              >
                HOME
              </Link>

              <Link
                href="/menu"
                className="text-white/70 transition hover:text-white"
              >
                MENU
              </Link>

              <a
                href="#story"
                className="text-white/70 transition hover:text-white"
              >
                OUR STORY
              </a>

             <a
  href="https://www.google.com/maps/search/?api=1&query=GLS+Avenue"
  target="_blank"
  rel="noopener noreferrer"
  className="text-white/70 transition hover:text-white"
>
  LOCATION
</a>
            </div>

            <Link
              href="/menu"
              className="rounded-full border border-white/30 px-5 py-3 text-xs font-semibold tracking-wide transition hover:bg-white hover:text-black"
            >
              EXPLORE MENU →
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Café image — no upload required */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/65" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/30" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-end px-6 pb-20 pt-32">
          <div className="max-w-4xl">
            <p className="mb-6 text-xs font-medium tracking-[0.45em] text-white/60">
              SPECIALTY COFFEE · FRESH BAKERY
            </p>

            <h1 className="text-6xl font-light leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
              Coffee made
              <br />
              for your
              <br />
              <span className="text-[#cdbba6]">little moments.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-7 text-white/65 md:text-lg">
              Freshly brewed coffee, handcrafted drinks and a cosy space
              designed for slow mornings, good conversations and little
              moments that matter.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/menu"
                className="rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#171513] transition hover:bg-[#d8c8b5]"
              >
                VIEW MENU →
              </Link>

              <button
                onClick={orderOnWhatsApp}
                className="rounded-full border border-white/40 px-7 py-4 text-sm font-semibold transition hover:bg-white hover:text-black"
              >
                ORDER ON WHATSAPP
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section
        id="story"
        className="bg-[#f3eee7] px-6 py-24 text-[#25211d] md:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs tracking-[0.4em] text-[#8b8176]">
              OUR STORY
            </p>

            <h2 className="mt-4 text-5xl font-light leading-tight md:text-6xl">
              More than
              <br />
              just coffee.
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#6d655d]">
              At Beam & Brew, we believe a café is more than a drink. It is a
              small moment of comfort, connection and inspiration.
            </p>

            <Link
              href="/menu"
              className="mt-8 inline-block rounded-full border border-[#332a24] px-6 py-3 text-sm font-semibold transition hover:bg-[#332a24] hover:text-white"
            >
              DISCOVER OUR MENU →
            </Link>
          </div>

          <div
            className="min-h-[450px] rounded-[2rem] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85')",
            }}
          />
        </div>
      </section>

      {/* SPECIAL */}
      <section className="bg-[#151310] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs tracking-[0.4em] text-white/40">
            HOUSE SPECIAL
          </p>

          <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <h2 className="text-5xl font-light md:text-7xl">
                Your perfect
                <br />
                <span className="text-[#cdbba6]">cup.</span>
              </h2>
            </div>

            <div className="rounded-[2rem] bg-[#f3eee7] p-8 text-[#25211d] md:p-10">
              <p className="text-xs tracking-[0.35em] text-[#8b8176]">
                BEAM SIGNATURE
              </p>

              <h3 className="mt-4 text-3xl font-medium">
                Signature Cappuccino
              </h3>

              <p className="mt-4 leading-7 text-[#6d655d]">
                Smooth espresso, creamy steamed milk and our signature roast.
              </p>

              <div className="mt-8 flex items-center justify-between">
                <span className="text-2xl font-semibold">₹219</span>

                <Link
                  href="/menu"
                  className="rounded-full bg-[#332a24] px-6 py-3 text-sm font-semibold text-white"
                >
                  VIEW MENU →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section
        id="location"
        className="bg-[#f3eee7] px-6 py-24 text-[#25211d]"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs tracking-[0.4em] text-[#8b8176]">
            COME VISIT US
          </p>

          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="text-5xl font-light md:text-6xl">
                Find your
                <br />
                little moment.
              </h2>

              <p className="mt-6 text-[#6d655d]">
                Open daily · 8:00 AM — 10:00 PM
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Beam%20%26%20Brew%20Cafe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit rounded-full bg-[#332a24] px-7 py-4 text-sm font-semibold text-white"
            >
              OPEN LOCATION →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#11100e] px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-white/50 md:flex-row">
          <div>
            <span className="font-semibold tracking-[0.3em] text-white">
              BEAM
            </span>
            <p className="mt-2">Coffee · Bakery · Little Moments</p>
          </div>

          <div className="flex gap-6">
            <Link href="/menu" className="hover:text-white">
              Menu
            </Link>

            <a href="#location" className="hover:text-white">
              Location
            </a>

            <button onClick={orderOnWhatsApp} className="hover:text-white">
              WhatsApp
            </button>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <button
        onClick={orderOnWhatsApp}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-[#25D366] px-5 py-4 text-sm font-bold text-white shadow-2xl transition hover:scale-105"
      >
        WhatsApp Order
      </button>
    </main>
  );
}