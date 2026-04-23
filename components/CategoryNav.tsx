"use client";

import { categories, menuGroups } from "@/data/menuData";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, AnimatePresence } from "framer-motion";
import { X, Martini, ChevronRight, Menu, Home, UtensilsCrossed, Gift, User, Coffee, Beer, Wine, Wind, Flame, GlassWater, Instagram, LayoutGrid, ShoppingBag, ChevronDown, Utensils } from "lucide-react";
import { useState } from "react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const getCategoryIcon = (id: string) => {
  switch (id) {
    case "bebidas-nao-alcoolicas":
      return <GlassWater className="w-4 h-4" />;
    case "drinks-da-casa":
      return <Martini className="w-4 h-4" />;
    case "cervejas":
      return <Beer className="w-4 h-4" />;
    case "whisky":
      return <Wine className="w-4 h-4" />;
    case "gin":
      return <Martini className="w-4 h-4" />;
    case "vodka":
      return <Flame className="w-4 h-4" />;
    case "pingas":
      return <Flame className="w-4 h-4" />;
    case "destilados":
      return <Flame className="w-4 h-4" />;
    case "vinhos":
      return <Wine className="w-4 h-4" />;
    case "narguiles":
      return <Wind className="w-4 h-4" />;
    case "baldes":
      return <ShoppingBag className="w-4 h-4" />;
    case "combos":
      return <LayoutGrid className="w-4 h-4" />;
    case "churrasco":
      return <Utensils className="w-4 h-4" />;
    default:
      return <UtensilsCrossed className="w-4 h-4" />;
  }
};

interface CategoryNavProps {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function CategoryNav({ 
  activeCategory, 
  onCategoryChange, 
  isOpen, 
  onClose,
  isCollapsed,
  onToggleCollapse
}: CategoryNavProps) {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['nao-alcoolicas', 'alcoolicas', 'comidas', 'narguile']);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId) 
        : [...prev, groupId]
    );
  };

  const NavContent = () => (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Sidebar Header - Logo Area */}
      <div className={cn(
        "p-6 flex items-center transition-all duration-300 border-b border-white/5",
        isCollapsed ? "justify-center" : "justify-between"
      )}>
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <Wine className="w-5 h-5 text-black" />
            </div>
            <span className="font-black text-sm tracking-tighter uppercase">Adega Exquenta</span>
          </div>
        )}
        {isCollapsed && (
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
            <Wine className="w-5 h-5 text-black" />
          </div>
        )}
      </div>

      {/* Main Navigation Icons - ONLY MENU NOW */}
      <div className="flex-1 flex flex-col py-4 overflow-y-auto">
        <nav className="px-3 space-y-1">
          <button
            className={cn(
              "w-full flex flex-col items-center justify-center py-4 rounded-xl transition-all duration-200 bg-white text-black shadow-xl"
            )}
          >
            <UtensilsCrossed className="w-5 h-5 mb-1" />
            {!isCollapsed && <span className="text-[9px] font-black uppercase tracking-widest">CARDÁPIO</span>}
          </button>
        </nav>

        {/* Groups and Categories */}
        <div className={cn(
          "mt-8 px-3 transition-all duration-300",
          isCollapsed ? "items-center" : "px-3"
        )}>
          {menuGroups.map((group) => (
            <div key={group.id} className="mb-4">
              {!isCollapsed ? (
                <button
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center justify-between px-4 py-3 text-white/40 hover:text-white transition-colors"
                >
                  <p className="text-[9px] font-black uppercase tracking-[0.2em]">{group.label}</p>
                  <ChevronDown className={cn(
                    "w-3 h-3 transition-transform duration-300",
                    expandedGroups.includes(group.id) ? "" : "-rotate-90"
                  )} />
                </button>
              ) : (
                <div className="h-px w-full bg-white/10 my-4" />
              )}
              
              <AnimatePresence initial={false}>
                {(expandedGroups.includes(group.id) || isCollapsed) && (
                  <motion.ul
                    initial={isCollapsed ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="space-y-1 overflow-hidden"
                  >
                    {group.categoryIds.map((catId) => {
                      const category = categories.find(c => c.id === catId);
                      if (!category) return null;
                      return (
                        <li key={category.id}>
                          <button
                            onClick={() => {
                              onCategoryChange(category.id);
                              onClose();
                            }}
                            className={cn(
                              "w-full text-left rounded-xl text-[10px] font-black transition-all duration-300 border uppercase tracking-widest flex items-center gap-3",
                              isCollapsed ? "justify-center py-4 px-0" : "px-4 py-3 justify-between",
                              activeCategory === category.id
                                ? "bg-white text-black border-white shadow-lg"
                                : "bg-transparent text-white/40 border-transparent hover:text-white hover:bg-white/5"
                            )}
                            title={category.label}
                          >
                            <div className="shrink-0">
                              {getCategoryIcon(category.id)}
                            </div>
                            {!isCollapsed && <span className="truncate flex-1">{category.label}</span>}
                            {!isCollapsed && activeCategory === category.id && <ChevronRight className="w-3 h-3 opacity-50" />}
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Social Media Section */}
      <div className={cn(
        "p-6 border-t border-white/5",
        isCollapsed ? "flex justify-center" : "block"
      )}>
        <a 
          href="https://instagram.com/adega.exquenta_" 
          target="_blank" 
          rel="noopener noreferrer"
          className={cn(
            "flex items-center gap-3 text-white/40 hover:text-white transition-colors group",
            isCollapsed ? "justify-center" : ""
          )}
        >
          <Instagram className="w-5 h-5" />
          {!isCollapsed && (
            <span className="text-[10px] font-black uppercase tracking-widest group-hover:translate-x-1 transition-transform">
              adega.exquenta_
            </span>
          )}
        </a>
      </div>

      {/* Collapse Toggle at Bottom */}
      <button 
        onClick={onToggleCollapse}
        className="hidden lg:flex items-center justify-center py-6 border-t border-white/5 text-white/20 hover:text-white transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop/Tablet Sidebar */}
      <aside className={cn(
        "hidden lg:block fixed left-0 top-0 bottom-0 z-40 transition-all duration-300",
        isCollapsed ? "w-20" : "w-72"
      )}>
        <NavContent />
      </aside>

      {/* Mobile Top Nav (like in the phone in image) */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-black z-40 flex items-center justify-between px-6 border-b border-white/5">
        <button onClick={onClose} className="p-2 -ml-2 text-white">
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2">
          <Wine className="w-5 h-5 text-white" />
          <span className="font-black text-white text-sm uppercase tracking-tighter">Adega Exquenta</span>
        </div>
      </div>

      {/* Mobile/Tablet Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-black z-[60] lg:hidden overflow-y-auto"
            >
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <NavContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
