export interface Product {
  id: string;
  name: string;
  category: 'hommes' | 'accessoires' | 'collections' | 'sales';
  subCategory: string;
  price: number;
  oldPrice?: number;
  image: string;
  tag?: string;
  sizes: string[];
  description: string;
}

export const PRODUCTS: Product[] = [
  // --- 6 ARTICLES HOMMES (périmètre intact) ---
  {
    id: 'h-01',
    name: 'Costume Croisé Laine Vierge Sable',
    category: 'hommes',
    subCategory: 'Tailoring',
    price: 185000,
    image: '/image/02.jpg',
    tag: 'Signature',
    sizes: ['46', '48', '50', '52', '54'],
    description: 'Coupe structurée, revers en pointe et finitions main réalisées dans notre atelier à Abidjan.'
  },
  {
    id: 'h-02',
    name: 'Veste de printemps Coton Oxford Clair',
    category: 'hommes',
    subCategory: 'Surchemises',
    price: 65000,
    image: '/image/v1.jpeg',
    tag: 'Nouveau',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Tissu respirant idéal pour le climat tropical, boutons en nacre véritable.'
  },
  {
    id: 'h-03',
    name: 'Polo Hommes Maille Légère Col Ouvert',
    category: 'hommes',
    subCategory: 'Mailles',
    price: 95000,
    image: '/image/pull.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Maille légère au tombé impeccable, col ouvert façon Riviera.'
  },
  {
    id: 'h-04',
    name: 'Veste de Smoking Velours Noir',
    category: 'hommes',
    subCategory: 'Tailoring',
    price: 145000,
    image: '/image/h-04-smoking.jpg',
    tag: 'Soirée',
    sizes: ['46', '48', '50', '52', '54'],
    description: 'Revers châle en satin de soie, bouton unique gainé et doublure respirante pensée pour les soirées.'
  },
  {
    id: 'h-05',
    name: 'Mocassins Pampilles Daim Tabac',
    category: 'hommes',
    subCategory: 'Accessoires',
    price: 85000,
    image: '/image/h-05-mocassins.jpg',
    tag: 'Fait Main',
    sizes: ['40', '41', '42', '43', '44', '45'],
    description: 'Cuir velours souple monté sur semelle cuir cousue Blake, patine artisanale.'
  },
  {
    id: 'h-06',
    name: 'Pantalon Gurkha Lin Lavé Olive',
    category: 'hommes',
    subCategory: 'Tailoring',
    price: 80000,
    image: '/image/h-06-gurkha.jpg',
    tag: 'Signature',
    sizes: ['40', '42', '44', '46'],
    description: 'Ceinture sartoriale intégrée à double boucle métal brossé, coupe fuselée.'
  },

  // --- ACCESSOIRES (uniquement sur /accessoires) ---
  {
    id: 'acc-01',
    name: 'Cravate Soie Sélection Maison',
    category: 'accessoires',
    subCategory: 'Cravates',
    price: 35000,
    image: '/image/crav.jpg',
    tag: 'Atelier',
    sizes: ['Unique'],
    description: 'Cravate élégante pour accompagner costumes, vestes et tenues de cérémonie.'
  },
  {
    id: 'acc-02',
    name: 'Sac Louis Vuitton Édition Limitée',
    category: 'accessoires',
    subCategory: 'Maroquinerie',
    price: 450000,
    image: '/image/sac01.jpg',
    tag: 'Maroquinerie',
    sizes: ['Unique'],
    description: 'Pièce de maroquinerie soignée pour le quotidien et les déplacements.'
  },
  {
    id: 'acc-03',
    name: 'Montre & Accessoire Poignet',
    category: 'accessoires',
    subCategory: 'Montres',
    price: 120000,
    image: '/image/patek.jpg',
    tag: 'Essentiel',
    sizes: ['Unique'],
    description: 'Pièce horlogère sobre et élégante pour compléter la silhouette.'
  },
  {
    id: 'acc-04',
    name: 'Chaîne Maille Métal',
    category: 'accessoires',
    subCategory: 'Bijoux',
    price: 400000,
    image: '/image/chaine.jpg',
    tag: 'Cérémonie',
    sizes: ['Unique'],
    description: 'Chaîne discrète et structurée pour apporter du relief à une tenue.'
  },
  {
    id: 'acc-05',
    name: 'Bracelet Cartier Or & Finition Atelier',
    category: 'accessoires',
    subCategory: 'Bijoux',
    price: 9500000,
    image: '/image/cartier.jpg',
    tag: 'Signature',
    sizes: ['Unique'],
    description: 'Bracelet iconique à la ligne structurée pour rehausser une tenue habillée ou décontractée.'
  },
  {
    id: 'acc-06',
    name: 'Sacoche Hermès Cuir Structuré',
    category: 'accessoires',
    subCategory: 'Maroquinerie',
    price: 900000,
    image: '/image/sac01.jpg',
    tag: 'Signature',
    sizes: ['Unique'],
    description: 'Sacoche sobre et structurée pensée pour transporter l’essentiel avec élégance.'
  },

  // --- VENTES PRIVÉES / ARCHIVES ---
  {
    id: 's-01',
    name: 'Polo en lin irlandais',
    category: 'sales',
    subCategory: 'Tailoring',
    price: 95000,
    oldPrice: 145000,
    image: '/image/h-03-polo.jpg',
    tag: '-35%',
    sizes: ['48', '50', '52'],
    description: 'Pièce d’archive de la collection précédente en pur lin irlandais.'
  },
  {
    id: 's-02',
    name: 'Blouson Léger Coton Structuré Olive',
    category: 'sales',
    subCategory: 'Vestes',
    price: 82000,
    oldPrice: 105000,
    image: '/image/blouson.jpeg',
    tag: '-30%',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Coupe nette et matière légère de fin de saison, facile à porter au quotidien.'
  },
  
  {
    id: 's-04',
    name: 'Lunettes Cartier Édition Limitée',
    category: 'sales',
    subCategory: 'Accessoires',
    price: 49000,
    oldPrice: 70000,
    image: '/image/cart.jpg',
    tag: '-30%',
    sizes: ['Unique'],
    description: 'Monture fine et légère au style affirmé pour compléter vos tenues de saison.'
  }
];