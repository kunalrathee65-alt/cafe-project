"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../../components/CartProvider";

export default function CheckoutPage() {
  const { cart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    if (!name || !phone || !address) {
      alert("Please fill all details");
      return;
    }

    alert(
      `Order Confirmed!\n\nName: ${name}\nPhone: ${phone}\nTotal: ₹${total}`
    );
  };

  return (
    <main className="min-h-screen bg-[#f7f3ed] px-6 py-12 text-[#2d241e]">
      <div className="mx-auto max-w-2xl">

        <p className="text-xs tracking-[0.35em] text-[#8b6f52]">
          BEAM & BREW
        </p>

        <h1 className="mt-3 text-4xl font-semibold">
          Checkout
        </h1>

        <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">

          <h2 className="text-xl font-semibold">
            Customer Details
          </h2>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="mt-5 w-full rounded-xl border border-[#ddd5cc] px-4 py-3 outline-none"
          />

          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number"
            className="mt-4 w-full rounded-xl border border-[#ddd5cc] px-4 py-3 outline-none"
          />

          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Delivery Address"
            rows={4}
            className="mt-4 w-full rounded-xl border border-[#ddd5cc] px-4 py-3 outline-none"
          />

          <div className="mt-6 border-t pt-5">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button
            onClick={placeOrder}
            className="mt-6 w-full rounded-full bg-[#2d241e] px-6 py-4 font-semibold text-white"
          >
            PLACE ORDER →
          </button>

          <Link
            href="checkout"
            className="mt-4 block text-center text-sm underline"
          >
            ← Back to Menu
          </Link>

        </div>
      </div>
    </main>
  );
}