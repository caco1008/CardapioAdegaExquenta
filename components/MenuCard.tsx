"use client";

import { Product } from "@/data/menuData";
import { motion } from "framer-motion";
import { forwardRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Beer, Coffee, Martini, Wine, Info, Ban, CheckCircle2, Wind, Flame, GlassWater, LayoutGrid, ShoppingBag, Utensils } from "lucide-react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const getIcon = (category: string) => {
  switch (category) {
    case "bebidas-nao-alcoolicas":
      return <GlassWater className="w-5 h-5" />;
    case "drinks-da-casa":
      return <Martini className="w-5 h-5" />;
    case "cervejas":
      return <Beer className="w-5 h-5" />;
    case "whisky":
      return <Wine className="w-5 h-5" />;
    case "gin":
      return <Martini className="w-5 h-5" />;
    case "vodka":
      return <Flame className="w-5 h-5" />;
    case "pingas":
      return <Flame className="w-5 h-5" />;
    case "destilados":
      return <Flame className="w-5 h-5" />;
    case "vinhos":
      return <Wine className="w-5 h-5" />;
    case "narguiles":
      return <Wind className="w-5 h-5" />;
    case "baldes":
      return <ShoppingBag className="w-5 h-5" />;
    case "combos":
      return <LayoutGrid className="w-5 h-5" />;
    case "churrasco":
      return <Utensils className="w-5 h-5" />;
    default:
      return <Info className="w-5 h-5" />;
  }
};

const MenuCard = forwardRef<HTMLDivElement, { product: Product }>(({ product }, ref) => {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative flex items-stretch overflow-hidden rounded-3xl transition-all duration-500 min-h-[140px] border border-black/[0.03]",
        product.available 
          ? "bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]" 
          : "bg-white grayscale opacity-40"
      )}
    >
      <div className="flex-1 p-5 flex flex-col justify-center">
        <h3 className="text-base font-black tracking-tight text-black uppercase mb-1 leading-tight">
          {product.name}
        </h3>
        <p className="text-black text-[10px] leading-relaxed line-clamp-2 font-black mb-4 uppercase tracking-wider">
          {product.description}
        </p>
        
        <div className="flex items-center gap-3">
          <span className="text-lg font-black text-black tabular-nums">
            R${product.price.toFixed(2).replace(".", ",")}
          </span>
          {!product.available && (
            <span className="text-[8px] text-white font-black uppercase tracking-tighter px-2 py-0.5 bg-black rounded-md shadow-sm">
              Esgotado
            </span>
          )}
        </div>
      </div>

      {/* Product Image Container - Positioned on the right like in the image */}
      <div className="w-[120px] md:w-[160px] bg-[#fafafa] relative overflow-hidden flex items-center justify-center shrink-0 border-l border-black/[0.03]">
        <div className="text-black group-hover:scale-110 transition-transform duration-700 opacity-[0.03]">
          {getIcon(product.category)}
        </div>
        
        {/* Circle decoration like in the reference image card */}
        <div className="absolute inset-2 rounded-full border border-black/[0.02]" />
        
        {/* Product Image */}
        <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
          {product.image && !product.image.includes('placeholder') ? (
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
              }}
            />
          ) : null}
          <div className={cn(
            "fallback-icon",
            product.image && !product.image.includes('placeholder') ? "hidden" : ""
          )}>
            {getIcon(product.category)}
          </div>
        </div>
      </div>
    </motion.div>
  );
});

MenuCard.displayName = "MenuCard";

export default MenuCard;
