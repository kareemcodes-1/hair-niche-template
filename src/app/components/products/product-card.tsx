'use client';

import { priceFormatter } from '@/lib/priceFormatter';
import React from 'react';
import { ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'sonner';
import useCart from '@/store';

const ProductCard = ({ item }: { item: any }) => {
  const addItem = useCart((s) => s.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(item);
    toast.success('Added to cart');
  };

  return (
    <a
      href={`/products/p/${item?.name?.replace(/\s+/g, '-')}`}
      className="group flex flex-col w-full"
    >
      {/* Image */}
      <div className="relative bg-[#f6f6f4] rounded-[12px] sm:rounded-[16px] aspect-[3/4] sm:aspect-[4/5] lg:aspect-square overflow-hidden">
        <Image
          src={item.imageUrl || item.img}
          alt={item.name || 'Product'}
          fill
          quality={90}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="mt-3 sm:mt-4 flex flex-col gap-1">
        <h2 className="text-[0.95rem] sm:text-[1.05rem] lg:text-[1.25rem] text-black font-medium leading-snug line-clamp-2">
          {item.name}
        </h2>
        <p className="text-[1rem] sm:text-[1.15rem] lg:text-[1.2rem] text-black/90 font-semibold">
          {priceFormatter(item.price)}
        </p>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        aria-label={`Add ${item.name} to bag`}
        className="btn-primary w-full mt-3 sm:mt-4 !px-2 !py-3 text-[0.65rem] sm:text-xs"
      >
        <ShoppingBag size={15} strokeWidth={1.8} className="mr-2" />
        ADD TO BAG
      </button>
    </a>
  );
};

export default ProductCard;