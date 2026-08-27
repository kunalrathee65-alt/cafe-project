"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../../components/CartProvider";

export default function CartPage() {
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    cart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [orderType, setOrderType] = useState("Dine In");
  const [tableNumber, setTableNumber] = useState("");
  const [instructions, setInstructions] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const orderOnWhatsApp = () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!customerName.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!mobile.trim()) {
      alert("Please enter your mobile number.");
      return;
    }

    if (mobile.replace(/\D/g, "").length < 10) {
      alert("Please enter a valid mobile number.");
      return;
    }

    if (orderType === "Dine In" && !tableNumber.trim()) {
      alert("Please enter your table number.");
      return;
    }

    const items = cart
      .map(
        (item) =>
          `${item.name} x ${item.quantity} = ₹${
            item.price * item.quantity
          }`
      )
      .join("\n");

    const message = `Hello Beam & Brew, I want to place an order.

CUSTOMER DETAILS
Name: ${customerName}
Mobile: ${mobile}
Order Type: ${orderType}${
      orderType === "Dine In"
        ? `\nTable No: ${tableNumber}`
        : ""
    }

ORDER DETAILS
${items}

Total: ₹${total}${
      instructions.trim()
        ? `\n\nSpecial Instructions: ${instructions}`
        : ""
    }

Thank you!`;

    const whatsappUrl = `https://wa.me/917404058425?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="min-h-screen bg-[#f7f3ed] px-6 py-10 text-[#2d241e]">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.35em] text-[#8b6f52]">
              BEAM & BREW
            </p>

            <h1 className="mt-2 text-4xl font-semibold">
              Your Cart
            </h1>
          </div>

          <Link
            href="/menu"
            className="rounded-full border border-[#3a2417] px-5 py-3 text-sm transition hover:bg-[#3a2417] hover:text-white"
          >
            ← Back to Menu
          </Link>
        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
            <div className="text-5xl">☕</div>

            <h2 className="mt-5 text-2xl font-semibold">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              Add something delicious from our menu.
            </p>

            <Link
              href="/menu"
              className="mt-7 inline-block rounded-full bg-[#3a2417] px-7 py-4 font-semibold text-white"
            >
              View Menu
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">

            {/* LEFT SIDE */}
            <div className="space-y-4">

              {/* Cart Items */}
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-4">

                    <div>
                      <h2 className="text-lg font-semibold">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        ₹{item.price} each
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-5 flex items-center justify-between">

                    {/* Quantity */}
                    <div className="flex items-center gap-3">

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1
                          )
                        }
                        className="h-9 w-9 rounded-full border border-[#d8cec3] transition hover:bg-[#f7f3ed]"
                      >
                        −
                      </button>

                      <span className="w-6 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1
                          )
                        }
                        className="h-9 w-9 rounded-full border border-[#d8cec3] transition hover:bg-[#f7f3ed]"
                      >
                        +
                      </button>

                    </div>

                    <p className="font-semibold">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                </div>
              ))}

              {/* Customer Details */}
              <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">

                <p className="text-xs tracking-[0.3em] text-[#8b6f52]">
                  CUSTOMER DETAILS
                </p>

                <h2 className="mt-3 text-2xl font-semibold">
                  Order Information
                </h2>

                {/* Name */}
                <div className="mt-6">
                  <label className="mb-2 block text-sm font-medium">
                    Your Name
                  </label>

                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) =>
                      setCustomerName(e.target.value)
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-[#d8cec3] bg-[#faf8f5] px-4 py-3 outline-none focus:border-[#3a2417]"
                  />
                </div>

                {/* Mobile */}
                <div className="mt-5">
                  <label className="mb-2 block text-sm font-medium">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) =>
                      setMobile(e.target.value)
                    }
                    placeholder="Enter mobile number"
                    maxLength={10}
                    className="w-full rounded-2xl border border-[#d8cec3] bg-[#faf8f5] px-4 py-3 outline-none focus:border-[#3a2417]"
                  />
                </div>

                {/* Order Type */}
                <div className="mt-5">
                  <label className="mb-2 block text-sm font-medium">
                    Order Type
                  </label>

                  <div className="grid grid-cols-2 gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        setOrderType("Dine In")
                      }
                      className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                        orderType === "Dine In"
                          ? "border-[#3a2417] bg-[#3a2417] text-white"
                          : "border-[#d8cec3] bg-[#faf8f5]"
                      }`}
                    >
                      🪑 Dine In
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setOrderType("Takeaway")
                      }
                      className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                        orderType === "Takeaway"
                          ? "border-[#3a2417] bg-[#3a2417] text-white"
                          : "border-[#d8cec3] bg-[#faf8f5]"
                      }`}
                    >
                      🥡 Takeaway
                    </button>

                  </div>
                </div>

                {/* Table Number */}
                {orderType === "Dine In" && (
                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-medium">
                      Table Number
                    </label>

                    <input
                      type="text"
                      value={tableNumber}
                      onChange={(e) =>
                        setTableNumber(e.target.value)
                      }
                      placeholder="Example: Table 5"
                      className="w-full rounded-2xl border border-[#d8cec3] bg-[#faf8f5] px-4 py-3 outline-none focus:border-[#3a2417]"
                    />
                  </div>
                )}

                {/* Instructions */}
                <div className="mt-5">
                  <label className="mb-2 block text-sm font-medium">
                    Special Instructions
                    <span className="ml-1 text-gray-400">
                      (Optional)
                    </span>
                  </label>

                  <textarea
                    value={instructions}
                    onChange={(e) =>
                      setInstructions(e.target.value)
                    }
                    placeholder="Less sugar, extra hot, etc."
                    rows={4}
                    className="w-full resize-none rounded-2xl border border-[#d8cec3] bg-[#faf8f5] px-4 py-3 outline-none focus:border-[#3a2417]"
                  />
                </div>

              </div>
            </div>

            {/* RIGHT SIDE - ORDER SUMMARY */}
            <div className="h-fit rounded-3xl bg-white p-6 shadow-sm lg:sticky lg:top-6">

              <p className="text-xs tracking-[0.3em] text-[#8b6f52]">
                ORDER SUMMARY
              </p>

              <h2 className="mt-3 text-2xl font-semibold">
                Your Order
              </h2>

              {/* Items */}
              <div className="mt-6 space-y-3 border-b border-[#e8ded4] pb-6">

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>

                    <span>
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}

              </div>

              {/* Total */}
              <div className="mt-6 flex items-center justify-between text-lg font-semibold">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              {/* Order Button */}
              <button
                onClick={() => setShowConfirm(true)}
                className="mt-7 w-full rounded-full bg-[#3a2417] px-5 py-4 font-semibold text-white transition hover:opacity-90"
              >
                Order Now on WhatsApp →
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                Your order details will open in WhatsApp.
              </p>

              {/* ============================= */}
              {/* CONFIRMATION POPUP */}
              {/* ============================= */}

              {showConfirm && (
                <div className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/50 px-4 py-6 sm:items-center sm:py-8">

                  {/* Popup Box */}
                  <div className="relative my-auto w-full max-w-lg max-h-[calc(100vh-3rem)] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:max-h-[90vh] sm:p-7">

                    {/* Close Button */}
                    <button
                      type="button"
                      onClick={() => setShowConfirm(false)}
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#f7f3ed] text-lg text-[#3a2417] transition hover:bg-[#e8ded4]"
                    >
                      ×
                    </button>

                    {/* Popup Header */}
                    <div className="pr-10">
                      <p className="text-xs tracking-[0.3em] text-[#8b6f52]">
                        BEAM & BREW
                      </p>

                      <h2 className="mt-3 text-2xl font-semibold text-[#2d241e]">
                        Ready to Order?
                      </h2>
                    </div>

                    {/* Form */}
                    <div className="mt-6 space-y-5">

                      {/* Customer Name */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#2d241e]">
                          Customer Name
                        </label>

                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) =>
                            setCustomerName(e.target.value)
                          }
                          placeholder="Enter your name"
                          className="w-full rounded-2xl border border-[#d8cec3] bg-white px-4 py-3 outline-none focus:border-[#3a2417]"
                        />
                      </div>

                      {/* Mobile */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#2d241e]">
                          Mobile Number
                        </label>

                        <input
                          type="tel"
                          value={mobile}
                          onChange={(e) =>
                            setMobile(e.target.value)
                          }
                          placeholder="Enter mobile number"
                          maxLength={10}
                          className="w-full rounded-2xl border border-[#d8cec3] bg-white px-4 py-3 outline-none focus:border-[#3a2417]"
                        />
                      </div>

                      {/* Order Type */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#2d241e]">
                          Order Type
                        </label>

                        <select
                          value={orderType}
                          onChange={(e) =>
                            setOrderType(e.target.value)
                          }
                          className="w-full rounded-2xl border border-[#d8cec3] bg-white px-4 py-3 outline-none focus:border-[#3a2417]"
                        >
                          <option value="Dine In">
                            Dine In
                          </option>

                          <option value="Takeaway">
                            Takeaway
                          </option>
                        </select>
                      </div>

                      {/* Table Number */}
                      {orderType === "Dine In" && (
                        <div>
                          <label className="mb-2 block text-sm font-medium text-[#2d241e]">
                            Table Number
                          </label>

                          <input
                            type="text"
                            value={tableNumber}
                            onChange={(e) =>
                              setTableNumber(e.target.value)
                            }
                            placeholder="Enter table number"
                            className="w-full rounded-2xl border border-[#d8cec3] bg-white px-4 py-3 outline-none focus:border-[#3a2417]"
                          />
                        </div>
                      )}

                      {/* Special Instructions */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#2d241e]">
                          Special Instructions
                          <span className="ml-1 text-gray-400">
                            (Optional)
                          </span>
                        </label>

                        <textarea
                          value={instructions}
                          onChange={(e) =>
                            setInstructions(e.target.value)
                          }
                          placeholder="Any special request?"
                          rows={4}
                          className="w-full resize-none rounded-2xl border border-[#d8cec3] bg-white px-4 py-3 outline-none focus:border-[#3a2417]"
                        />
                      </div>

                    </div>

                    {/* Message */}
                    <p className="mt-5 text-sm text-gray-500">
                      Please confirm your order before opening WhatsApp.
                    </p>

                    {/* Total */}
                    <div className="mt-5 rounded-2xl bg-[#f7f3ed] p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                          Total
                        </span>

                        <span className="text-xl font-semibold text-[#2d241e]">
                          ₹{total}
                        </span>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-6 grid grid-cols-2 gap-3 pb-1">

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirm(false)
                        }
                        className="rounded-full border border-[#d8cec3] px-4 py-3 font-semibold text-[#3a2417] transition hover:bg-[#f7f3ed]"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowConfirm(false);
                          orderOnWhatsApp();
                        }}
                        className="rounded-full bg-[#3a2417] px-4 py-3 font-semibold text-white transition hover:opacity-90"
                      >
                        Confirm & Order
                      </button>

                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>
        )}
      </div>
    </main>
  );
}