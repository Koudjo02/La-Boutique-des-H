'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  ShoppingBag,
  Check,
  X,
  ArrowLeft
} from 'lucide-react';
import { PRODUCTS, Product } from '@/data/products';

const CATEGORY_META: Record<string, { title: string; subtitle: string }> = {
  hommes: {
    title: 'Vestiaire Hommes',
    subtitle: 'Tailoring contemporain, mailles fines et pièces essentielles façonnées avec précision.'
  },
  accessoires: {
    title: 'Accessoires',
    subtitle: 'Ceintures, pochettes, maroquinerie et pièces choisies qui signent l’allure.'
  },
  accessoire: {
    title: 'Accessoires',
    subtitle: 'Ceintures, pochettes, maroquinerie et pièces choisies qui signent l’allure.'
  },
  collections: {
    title: 'Nos Collections',
    subtitle: 'L’intégralité des créations de La Boutique des H. — Saison 2026.'
  },
  sales: {
    title: 'Ventes Privées & Archives',
    subtitle: 'Une sélection exclusive de pièces emblématiques à prix privilégiés.'
  }
};

export default function CategoryPage() {
  const params = useParams();
  const category = (params?.category as string)?.toLowerCase();

  const [selectedSubCat, setSelectedSubCat] = useState<string>('Tout');
  const [sortBy, setSortBy] = useState<'default' | 'asc' | 'desc'>('default');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [addedToast, setAddedToast] = useState<string | null>(null);

  // Réinitialiser le filtre de sous-catégorie lorsqu'on change de catégorie dans l'URL
  useEffect(() => {
    setSelectedSubCat('Tout');
    setSortBy('default');
  }, [category]);

  // Bloquer le scroll arrière et fermer sur Echap quand l'aperçu est ouvert
  useEffect(() => {
    if (!quickViewProduct) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickViewProduct(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [quickViewProduct]);

  if (!category || !CATEGORY_META[category]) {
    return notFound();
  }

  const meta = CATEGORY_META[category];

  const baseProducts = useMemo(() => {
    if (category === 'collections') return PRODUCTS;
    if (category === 'accessoire') {
      return PRODUCTS.filter((p) => p.category === 'accessoires');
    }
    return PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const subCategories = useMemo(() => {
    const subs = Array.from(new Set(baseProducts.map((p) => p.subCategory)));
    return ['Tout', ...subs];
  }, [baseProducts]);

  const displayedProducts = useMemo(() => {
    let list = [...baseProducts];
    if (selectedSubCat !== 'Tout') {
      list = list.filter((p) => p.subCategory === selectedSubCat);
    }
    if (sortBy === 'asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [baseProducts, selectedSubCat, sortBy]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';

  const openQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setSelectedSize(product.sizes[0]);
  };

  const handleAddToCart = (product: Product, size: string) => {
    setAddedToast(`${product.name} (Taille ${size}) ajouté au panier`);
    setQuickViewProduct(null);
    setTimeout(() => setAddedToast(null), 3500);
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111111] pb-24">
      <AnimatePresence>
        {addedToast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-50 bg-[#111111] text-white px-5 py-3.5 border border-[#C5A059] shadow-2xl flex items-center justify-center gap-3 text-xs sm:text-sm tracking-wide"
          >
            <Check className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span className="truncate">{addedToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* En-tête éditorial avec bouton Retour */}
      <section className="pt-8 pb-10 px-4 sm:px-6 md:px-16 border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-[40px] px-2 -ml-2 text-xs uppercase tracking-[0.2em] text-neutral-600 hover:text-[#111111] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#C5A059]" />
              <span>Retour</span>
            </Link>
          </div>

          <div className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.25em] text-[#C5A059] mb-3 font-medium"
            >
              LA BOUTIQUE DES H. • ABIDJAN
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#111111] mb-4"
            >
              {meta.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.16 }}
              className="text-neutral-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed"
            >
              {meta.subtitle}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Barre de filtres et de tri */}
      <section className="bg-[#FAF9F6] border-b border-neutral-200 px-4 sm:px-6 md:px-16 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {subCategories.map((sub) => (
              <button
                type="button"
                key={sub}
                onClick={() => setSelectedSubCat(sub)}
                className={`min-h-[40px] px-4 py-2 text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
                  selectedSubCat === sub
                    ? 'bg-[#111111] text-white'
                    : 'bg-white text-neutral-700 hover:text-black border border-neutral-300'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 text-xs text-neutral-600">
            <span>{displayedProducts.length} pièce(s)</span>
            <label className="flex items-center gap-2 min-h-[40px] px-3 bg-white border border-neutral-300">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <select
                aria-label="Trier les produits"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'default' | 'asc' | 'desc')}
                className="bg-transparent text-neutral-800 font-medium focus:outline-none cursor-pointer"
              >
                <option value="default">Sélection</option>
                <option value="asc">Prix croissant</option>
                <option value="desc">Prix décroissant</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Grille Produits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 pt-10">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10"
        >
          <AnimatePresence>
            {displayedProducts.map((product) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group cursor-pointer"
                onClick={() => openQuickView(product)}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200 mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {product.tag && (
                    <span className="absolute top-3 left-3 z-10 bg-[#111111] text-[#C5A059] text-[10px] uppercase tracking-[0.2em] px-3 py-1">
                      {product.tag}
                    </span>
                  )}

                  {/* Bouton rapide visible sur mobile, révélé au survol sur desktop */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-4 sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/75 via-black/35 to-transparent">
                    <button
                      type="button"
                      className="w-full min-h-[44px] py-2.5 bg-white text-[#111111] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C5A059] hover:text-white transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Aperçu rapide
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-neutral-400 mb-1">
                      {product.subCategory}
                    </p>
                    <h2 className="font-serif text-lg text-[#111111] group-hover:text-[#C5A059] transition-colors">
                      {product.name}
                    </h2>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-medium text-[#111111]">
                      {formatPrice(product.price)}
                    </p>
                    {product.oldPrice && (
                      <p className="text-xs text-neutral-400 line-through">
                        {formatPrice(product.oldPrice)}
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Aperçu produit avec image unique sans boutons d'agrandissement */}
      <AnimatePresence>
        {quickViewProduct && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={quickViewProduct.name}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/65 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 80 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-4xl max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 rounded-t-2xl sm:rounded-none shadow-2xl relative"
            >
              {/* Barre supérieure mobile avec croix de fermeture */}
              <div className="sticky top-0 z-20 flex items-center justify-end px-4 py-3 bg-white/95 backdrop-blur-sm border-b border-neutral-100 md:hidden">
                <button
                  type="button"
                  aria-label="Fermer l'aperçu"
                  onClick={() => setQuickViewProduct(null)}
                  className="w-10 h-10 flex items-center justify-center border border-neutral-200 text-[#111111] active:bg-neutral-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Croix de fermeture desktop */}
              <button
                type="button"
                aria-label="Fermer l'aperçu"
                onClick={() => setQuickViewProduct(null)}
                className="hidden md:flex items-center justify-center absolute top-4 right-4 z-20 w-10 h-10 bg-white/90 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Colonne Photo Unique */}
              <div className="bg-neutral-100 flex">
                <div className="relative w-full h-72 sm:h-96 md:h-auto md:min-h-[420px] overflow-hidden">
                  <img
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Colonne Informations & Sélection */}
              <div className="p-5 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C5A059] mb-2">
                    {quickViewProduct.subCategory}
                  </p>
                  <h3 className="font-serif text-2xl text-[#111111] mb-2">
                    {quickViewProduct.name}
                  </h3>
                  <p className="text-lg font-medium text-[#111111] mb-4">
                    {formatPrice(quickViewProduct.price)}
                  </p>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {quickViewProduct.description}
                  </p>

                  <div className="mb-7">
                    <p className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
                      Taille : <span className="text-black font-semibold">{selectedSize}</span>
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {quickViewProduct.sizes.map((size) => (
                        <button
                          type="button"
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`min-w-[44px] h-11 px-3 text-xs font-medium border transition-all ${
                            selectedSize === size
                              ? 'border-[#111111] bg-[#111111] text-white'
                              : 'border-neutral-300 text-neutral-700 hover:border-black'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    className="sm:hidden min-h-[48px] w-full border border-neutral-300 text-[#111111] text-xs uppercase tracking-[0.2em] font-medium"
                  >
                    Fermer
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(quickViewProduct, selectedSize)}
                    className="flex-1 min-h-[48px] py-3.5 px-4 bg-[#111111] text-white text-xs uppercase tracking-[0.25em] hover:bg-[#C5A059] transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Ajouter au panier</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}