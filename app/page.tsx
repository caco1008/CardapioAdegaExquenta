"use client";

import { useState, useEffect } from "react";
import { menuData, categories } from "@/data/menuData";
import CategoryNav from "@/components/CategoryNav";
import MenuCard from "@/components/MenuCard";
import { QRCodeSVG } from "qrcode.react";
import { motion, AnimatePresence } from "framer-motion";
import { Wine, Search, QrCode, X, Menu } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [showQRCode, setShowQRCode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const filteredProducts = menuData.filter(
    (product) =>
      product.category === activeCategory &&
      (product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className={cn(
      "min-h-screen bg-white text-black selection:bg-black selection:text-white transition-all duration-300",
      isSidebarCollapsed ? "lg:pl-20" : "lg:pl-72"
    )}>
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <CategoryNav 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Mobile Top Header (re-added for navigation) */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-black z-40 flex items-center justify-between px-6 border-b border-white/5">
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-white">
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2">
          <Wine className="w-5 h-5 text-white" />
          <span className="font-black text-white text-sm uppercase tracking-tighter">Adega Exquenta</span>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 pt-16 lg:pt-0">
        {/* Content Header (like the tablet in the image) */}
        <header className="px-6 py-12 lg:py-16 max-w-5xl mx-auto flex flex-col items-center lg:items-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1.5 h-6 bg-black rounded-full" />
            <div className="flex items-center gap-2">
              <Wine className="w-6 h-6 text-black" />
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight">
                {categories.find(c => c.id === activeCategory)?.label}
              </h2>
            </div>
          </div>
          <p className="text-black text-xs font-black uppercase tracking-[0.3em] mb-10">
            Navegue por nossa seleção premium
          </p>

          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black opacity-20" />
              <input
                type="text"
                placeholder="PESQUISAR..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-black/[0.05] rounded-2xl py-4 pl-12 pr-4 text-xs text-black focus:outline-none focus:ring-2 focus:ring-black/5 transition-all placeholder:text-black placeholder:opacity-20 font-black tracking-widest shadow-sm"
              />
            </div>

            <button
              onClick={() => setShowQRCode(true)}
              className="flex items-center gap-3 px-6 py-4 bg-black text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all active:scale-95 group shrink-0"
            >
              <QrCode className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
              <span className="text-[10px] font-black uppercase tracking-widest">Ver QR Code</span>
            </button>
          </div>
        </header>

        {/* Menu Grid */}
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <MenuCard key={product.id} product={product} />
                ))
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-full py-32 text-center"
                >
                  <Search className="w-12 h-12 text-black opacity-5 mx-auto mb-4" />
                  <p className="text-black opacity-20 text-[10px] font-black uppercase tracking-widest">Nenhum item encontrado.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 border-t border-black/[0.05] px-12 bg-zinc-50/50">
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
            <div className="text-center">
              <Wine className="w-6 h-6 mx-auto mb-4" />
              <p className="text-black text-[15px] font-black uppercase tracking-[0.3em] mb-2">
                Adega Exquenta
              </p>
              <p className="text-black opacity-40 text-[10px] font-bold uppercase tracking-widest">
                Rua Arte de Sol 10C
              </p>
            </div>
            
            <div className="flex items-center gap-6 text-[9px] font-black uppercase tracking-[0.5em] text-black opacity-20">
              <div className="h-px w-12 bg-black opacity-10" />
              EST. 2025
              <div className="h-px w-12 bg-black opacity-10" />
            </div>
          </div>
        </footer>
      </div>

      {/* QR Code Modal Style - Black with White details */}
      <AnimatePresence>
        {showQRCode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/95 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-black border border-white/20 p-10 rounded-[3rem] max-w-sm w-full relative flex flex-col items-center shadow-[0_0_100px_rgba(255,255,255,0.05)]"
            >
              <button
                onClick={() => setShowQRCode(false)}
                className="absolute top-8 right-8 p-2 rounded-full hover:bg-white hover:text-black text-white transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-8">
                <Wine className="w-8 h-8 text-white" />
              </div>

              <h2 className="text-2xl font-black mb-2 uppercase tracking-tight text-white">CARDÁPIO DIGITAL</h2>
              <p className="text-white opacity-40 text-center text-[10px] mb-10 uppercase tracking-[0.2em] leading-relaxed">
                Escaneie para acessar a<br />experiência completa.
              </p>
              
              <div className="bg-white p-6 rounded-[2.5rem] shadow-[0_0_50px_rgba(255,255,255,0.1)] mb-10">
                <QRCodeSVG value={currentUrl || "https://adegaexquenta.netlify.app/"} size={180} />
              </div>
              
              <p className="text-white font-black tracking-[0.4em] text-[10px] uppercase opacity-40">
                ADEGA EXQUENTA
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
