'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShoppingBag, Instagram, Twitter, MessageCircle } from 'lucide-react';
import useCart from '@/hooks/useCart';
import productToCartItem from '@/lib/adapters/cartAdapter';
import useToastStore from '@/store/toastStore';
import type { Product } from '@/types';

interface Card3DProps {
  product: Product;
}

const Card3D: React.FC<Card3DProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem, openMini } = useCart();
  const addToast = useToastStore((s) => s.addToast);

  const price = product.price?.sale || product.price?.regular || 0;
  const imageUrl = product.colors?.[0]?.images?.[0] || 'https://via.placeholder.com/600x800?text=No+Image';

  const onQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const cartItem = productToCartItem(product as any, { qty: 1 });
    addItem(cartItem);
    openMini();
    try {
      addToast({
        title: 'Added to cart',
        message: `${product.name} added.`,
        type: 'success',
        duration: 3000,
      });
    } catch (e) {}
  };

  return (
    <div
      className="perspective w-full max-w-[290px] h-[320px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        perspective: '1000px',
      }}
    >
      <div
        className="relative w-full h-full rounded-[50px] transition-all duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: isHovered ? 'rotateX(10deg) rotateY(20deg)' : 'rotateX(0deg) rotateY(0deg)',
          backgroundImage: `linear-gradient(135deg, rgb(168, 85, 247) 0%, rgb(236, 72, 153) 100%)`,
          boxShadow: isHovered
            ? 'rgba(168, 85, 247, 0.3) 30px 50px 25px -40px, rgba(168, 85, 247, 0.1) 0px 25px 30px 0px'
            : 'rgba(168, 85, 247, 0) 40px 50px 25px -40px, rgba(168, 85, 247, 0.2) 0px 25px 25px -5px',
        }}
      >
        {/* Glass Effect Overlay */}
        <div
          className="absolute inset-[8px] rounded-[55px] border-l border-b border-white/50"
          style={{
            transformStyle: 'preserve-3d',
            background: 'linear-gradient(0deg, rgba(255, 255, 255, 0.349) 0%, rgba(255, 255, 255, 0.815) 100%)',
            transform: 'translate3d(0px, 0px, 25px)',
            backdropFilter: 'blur(5px)',
            WebkitBackdropFilter: 'blur(5px)',
          }}
        />

        {/* Logo Circles */}
        <div className="absolute right-0 top-0 transform-gpu">
          {[1, 2, 3, 4, 5].map((num) => (
            <div
              key={num}
              className="absolute rounded-full bg-cyan-300/20 backdrop-blur-md"
              style={{
                width: `${170 - (num - 1) * 30}px`,
                aspectRatio: '1',
                top: `${8 + (num - 1) * 5}px`,
                right: `${8 + (num - 1) * 5}px`,
                transformStyle: 'preserve-3d',
                transform: isHovered
                  ? `translate3d(0, 0, ${20 + (num - 1) * 20}px)`
                  : `translate3d(0, 0, ${20 + (num - 1) * 20}px)`,
                transition: `all 0.5s ease-in-out ${0.4 * (num - 1)}s`,
                boxShadow: 'rgba(100, 100, 111, 0.2) -10px 10px 20px 0px',
              }}
            >
              {num === 5 && (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <div
          className="relative z-10 p-6 pt-20"
          style={{
            transform: 'translate3d(0, 0, 26px)',
            transformStyle: 'preserve-3d',
          }}
        >
          <h3 className="text-lg font-bold text-purple-700 dark:text-purple-300 truncate">
            {product.name}
          </h3>
          <p className="text-sm text-purple-600 dark:text-purple-400 mt-2 line-clamp-2">
            {product.category} Collection
          </p>
          <p className="text-xs text-purple-500 dark:text-purple-400 mt-3">
            Premium Fashion Piece
          </p>
        </div>

        {/* Bottom Section */}
        <div
          className="absolute bottom-5 left-5 right-5 flex items-center justify-between z-20"
          style={{
            transform: 'translate3d(0, 0, 26px)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Social Buttons */}
          <div className="flex gap-2">
            {[
              { Icon: Instagram, delay: 0.4 },
              { Icon: Twitter, delay: 0.6 },
              { Icon: MessageCircle, delay: 0.8 },
            ].map(({ Icon, delay }, idx) => (
              <button
                key={idx}
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-black transition-all duration-200"
                style={{
                  transform: isHovered ? 'translate3d(0, 0, 50px)' : 'translate3d(0, 0, 0px)',
                  boxShadow: isHovered
                    ? 'rgba(168, 85, 247, 0.2) -5px 20px 10px 0px'
                    : 'rgba(168, 85, 247, 0.5) 0px 7px 5px -5px',
                  transition: `all 0.2s ease-in-out ${delay}s`,
                }}
              >
                <Icon className="w-4 h-4 text-purple-700 hover:text-white" />
              </button>
            ))}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={onQuickAdd}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-xs font-bold hover:shadow-lg transition-all duration-200 flex items-center gap-2"
            style={{
              transform: isHovered ? 'translate3d(0, 0, 10px)' : 'translate3d(0, 0, 0px)',
            }}
          >
            <ShoppingBag className="w-3 h-3" />
            ${price}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card3D;
