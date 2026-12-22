"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import Image from "next/image";
import useCart, { getProductImage } from "@/store";
import { priceFormatter } from "@/lib/priceFormatter";

type CartModalProps = {
  openCartModal: boolean;
  setOpenCartModal: React.Dispatch<React.SetStateAction<boolean>>;
  onCheckout: () => void;
};

const CartModal = ({ openCartModal, setOpenCartModal, onCheckout }: CartModalProps) => {
  const { cartItems, removeItem, increaseQuantity, decreaseQuantity } = useCart();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (openCartModal) {
      gsap.fromTo(ref.current, { x: "100%" }, { x: 0, duration: 0.5, ease: "power3.out" });
    } else {
      gsap.to(ref.current, { x: "100%", duration: 0.4, ease: "power3.in" });
    }
  }, [openCartModal]);

  const subtotal = cartItems.reduce((acc, { item, quantity }) => acc + item.price * quantity, 0);

  return createPortal(
    <div className="fixed top-0 right-0 h-[100dvh] lg:w-[50%] w-full z-[360] pointer-events-auto">
      <div ref={ref} className="flex flex-col h-full bg-white relative shadow-lg translate-x-full">
        {/* Header */}
        <div className="flex items-center justify-between px-[1.5rem] lg:px-8 pt-[1.5rem] lg:pt-8 pb-4">
          <h2 className="text-[1.3rem] lg:text-[1.7rem] text-black">Cart</h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setOpenCartModal(false)}
            className="cursor-pointer"
          >
            <X size={25} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-[1.5rem] lg:px-[2rem]">
          {cartItems.length > 0 ? (
            <div className="flex flex-col">
              {cartItems.map(({ item, quantity }) => {
                const image = getProductImage(item);
                return (
                  <div
                    key={item._id}
                    className="flex items-start gap-[1rem] w-full border-b border-black/10 py-[1.2rem] lg:py-[1.5rem]"
                  >
                    <div className="relative w-[4.5rem] h-[4.5rem] lg:w-[5rem] lg:h-[5rem] flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                      {image && (
                        <Image src={image} alt={item.name} fill sizes="80px" className="object-cover" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-3">
                        <p className="text-[.85rem] lg:text-[1.05rem] font-[300] text-black line-clamp-2">
                          {item.name}
                        </p>
                        <span className="text-[.85rem] lg:text-[.9rem] font-[300] text-black flex-shrink-0">
                          {priceFormatter(item.price)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-[.8rem]">
                        <div className="flex items-center gap-[.75rem] lg:gap-[1rem] border border-black/15 rounded-full px-[.8rem] py-[.3rem]">
                          <button type="button" aria-label="Decrease quantity" onClick={() => decreaseQuantity(item._id)}>
                            <Minus size={12} strokeWidth={1.5} className="cursor-pointer text-black/60 hover:text-black transition-colors" />
                          </button>
                          <span className="text-[.8rem] lg:text-[.85rem] font-[300] min-w-[1rem] text-center">
                            {quantity}
                          </span>
                          <button type="button" aria-label="Increase quantity" onClick={() => increaseQuantity(item._id)}>
                            <Plus size={12} strokeWidth={1.5} className="cursor-pointer text-black/60 hover:text-black transition-colors" />
                          </button>
                        </div>
                        <button type="button" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item._id)} className="cursor-pointer">
                          <X size={20} strokeWidth={1.5} className="text-black/30 hover:text-black transition-colors" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 h-full text-center">
              <ShoppingBag size={40} strokeWidth={1.2} className="text-black/30" />
              <h1 className="text-[1.25rem] lg:text-[1.75rem] text-black/70">Your cart is empty.</h1>
            </div>
          )}
        </div>

        {/* Subtotal + checkout */}
        {cartItems.length > 0 && (
          <div className="shrink-0 border-t border-black/10 px-[1.5rem] lg:px-[2rem] pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div className="flex justify-between items-center">
              <span className="text-[.9rem] lg:text-[1rem] font-[300]">Subtotal</span>
              <span className="text-[.95rem] lg:text-[1.1rem] font-medium">{priceFormatter(subtotal)}</span>
            </div>
            <p className="mt-1 mb-4 text-xs text-black/50">Delivery is calculated at checkout.</p>
            <button type="button" onClick={onCheckout} className="btn-primary dark-pink !w-full">
              CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default CartModal;