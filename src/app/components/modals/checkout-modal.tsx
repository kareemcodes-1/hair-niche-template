"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import Image from "next/image";
import { X, CheckCircle2, Landmark, CreditCard } from "lucide-react";
import useCart, { getProductImage } from "@/store";
import { priceFormatter } from "@/lib/priceFormatter";
import { Spinner } from "@/components/ui/spinner";

// Edit these per business
const DELIVERY_FEE = 3000;
const BANK = { bank: "Your Bank Name", number: "0123456789" };

type Props = { onClose: () => void };
type Method = "paystack" | "transfer";

const inputClass =
  "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[16px] md:text-sm text-black outline-none transition-colors placeholder:text-black/35 focus:border-[#FD3F92]";

const CheckoutModal = ({ onClose }: Props) => {
  const { cartItems, clearCart } = useCart();

  const [step, setStep] = useState<"form" | "processing" | "success">("form");
  const [method, setMethod] = useState<Method>("paystack");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "Nigeria",
  });
  const [business, setBusiness] = useState({ name: "", whatsapp: "" });
  const [placed, setPlaced] = useState({ ref: "", firstName: "", total: 0, lines: "" });

  useEffect(() => {
    fetch("/api/site-settings")
      .then((r) => r.json())
      .then((d) => setBusiness({ name: d.businessName || "", whatsapp: d.whatsapp || "" }))
      .catch(() => {});
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const subtotal = cartItems.reduce((acc, { item, quantity }) => acc + item.price * quantity, 0);
  const total = subtotal + DELIVERY_FEE;

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");

    // Demo only: simulate payment, then show the success screen
    setTimeout(() => {
      setPlaced({
        ref: `#${Math.floor(1000 + Math.random() * 9000)}`,
        firstName: form.name.trim().split(" ")[0],
        total,
        lines: cartItems.map((c) => `${c.quantity} x ${c.item.name}`).join(", "),
      });
      clearCart();
      setStep("success");
    }, 1800);
  };

  const whatsappDigits = business.whatsapp.replace(/\D/g, "");
  const whatsappHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        `Hi, I just placed order ${placed.ref}: ${placed.lines}. Total: ${priceFormatter(placed.total)}.`
      )}`
    : "";

  return createPortal(
    <div className="fixed inset-0 z-[400] flex items-end justify-center bg-black/50 md:items-center md:p-6">
      <div className="relative flex max-h-[100dvh] w-full flex-col overflow-hidden bg-white md:max-h-[92vh] md:max-w-[980px] md:rounded-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-black/10 px-5 py-4 md:px-8">
          <h2 className="text-[1.25rem] text-black md:text-[1.6rem]">
            {step === "success" ? "Order placed" : "Checkout"}
          </h2>
          <button type="button" aria-label="Close checkout" onClick={onClose}>
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        {step === "success" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 overflow-y-auto px-6 py-14 text-center">
            <CheckCircle2 size={56} strokeWidth={1.4} className="text-[#FD3F92]" />
            <h3 className="text-[1.5rem] text-black md:text-[2rem]">
              Thank you{placed.firstName ? `, ${placed.firstName}` : ""}!
            </h3>
            <p className="max-w-md text-[0.95rem] text-black/60">
              Your order {placed.ref} has been received. {business.name || "We"} will confirm the details with you shortly.
            </p>
            <p className="text-[1rem] font-medium text-black">Total: {priceFormatter(placed.total)}</p>
            <div className="mt-2 flex w-full max-w-sm flex-col gap-3">
              {whatsappHref && (
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-primary dark-pink !w-full text-center">
                  SEND ORDER ON WHATSAPP
                </a>
              )}
              <button type="button" onClick={onClose} className="rounded-full border border-black/15 px-6 py-3 text-sm text-black transition-colors hover:bg-black/5">
                Continue shopping
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[1.2fr_1fr] lg:overflow-hidden">
            {/* Details + payment */}
            <div className="order-2 flex flex-col gap-6 px-5 py-6 md:px-8 lg:order-1 lg:overflow-y-auto">
              <div className="flex flex-col gap-3">
                <h3 className="text-[1rem] font-medium text-black">Contact & delivery</h3>
                <input required value={form.name} onChange={update("name")} placeholder="Full name" autoComplete="name" className={inputClass} />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required type="email" value={form.email} onChange={update("email")} placeholder="Email" autoComplete="email" className={inputClass} />
                  <input required type="tel" value={form.phone} onChange={update("phone")} placeholder="Phone number" autoComplete="tel" className={inputClass} />
                </div>
                <input required value={form.address} onChange={update("address")} placeholder="Delivery address" autoComplete="street-address" className={inputClass} />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required value={form.city} onChange={update("city")} placeholder="City" autoComplete="address-level2" className={inputClass} />
                  <input required value={form.country} onChange={update("country")} placeholder="Country" autoComplete="country-name" className={inputClass} />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-[1rem] font-medium text-black">Payment</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    { id: "paystack" as Method, label: "Pay with Paystack", icon: <CreditCard size={18} /> },
                    { id: "transfer" as Method, label: "Bank transfer", icon: <Landmark size={18} /> },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMethod(opt.id)}
                      aria-pressed={method === opt.id}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                        method === opt.id
                          ? "border-[#FD3F92] bg-pink-50/40 text-black"
                          : "border-black/15 text-black/70 hover:border-black/30"
                      }`}
                    >
                      {opt.icon}
                      {opt.label}
                    </button>
                  ))}
                </div>

                {method === "transfer" ? (
                  <div className="rounded-xl bg-neutral-50 px-4 py-3 text-sm text-black/70">
                    <p>Bank: {BANK.bank}</p>
                    <p>Account number: {BANK.number}</p>
                    <p>Account name: {business.name || "Your Business"}</p>
                  </div>
                ) : (
                  <p className="text-xs text-black/50">You'll pay securely with your card or bank via Paystack.</p>
                )}
              </div>
            </div>

            {/* Summary */}
            <div className="order-1 flex flex-col gap-4 border-b border-black/10 bg-neutral-50 px-5 py-6 md:px-8 lg:order-2 lg:overflow-y-auto lg:border-b-0 lg:border-l">
              <h3 className="text-[1rem] font-medium text-black">Order summary</h3>

              <div className="flex flex-col gap-4">
                {cartItems.map(({ item, quantity }) => {
                  const image = getProductImage(item);
                  return (
                    <div key={item._id} className="flex items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-neutral-200">
                        {image && <Image src={image} alt={item.name} fill sizes="56px" className="object-cover" />}
                        <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-bl-lg bg-black px-1 text-[0.65rem] text-white">
                          {quantity}
                        </span>
                      </div>
                      <p className="min-w-0 flex-1 text-sm text-black line-clamp-2">{item.name}</p>
                      <span className="shrink-0 text-sm text-black">{priceFormatter(item.price * quantity)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2 flex flex-col gap-2 border-t border-dashed border-black/15 pt-4 text-sm">
                <div className="flex justify-between text-black/70">
                  <span>Subtotal</span>
                  <span>{priceFormatter(subtotal)}</span>
                </div>
                <div className="flex justify-between text-black/70">
                  <span>Delivery</span>
                  <span>{priceFormatter(DELIVERY_FEE)}</span>
                </div>
                <div className="flex justify-between pt-2 text-[1rem] font-medium text-black">
                  <span>Total</span>
                  <span>{priceFormatter(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={step === "processing" || cartItems.length === 0}
                className="btn-primary dark-pink !w-full mt-2 disabled:opacity-70"
              >
                {step === "processing" ? <Spinner className="size-6" /> : `PAY ${priceFormatter(total)}`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};

export default CheckoutModal;