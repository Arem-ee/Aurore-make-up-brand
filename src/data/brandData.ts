import heroRoseImg from '../assets/images/hero_cgi_3d_rose_1796570150547.jpg';

export interface HeroLook {
  id: string;
  indexLabel: string;
  lookName: string;
  headline: string;
  italicWord: string;
  image: string;
  alt: string;
  featuredProductId: string;
  featuredShadeIndex: number;
  ambientGlow: string;
}

export interface ProductShade {
  name: string;
  hex: string;
  sheenHex?: string;
  filter?: string;
}

export type ProductCategory = 'Complexion' | 'Lips' | 'Eyes' | 'Cheeks';

export type VesselType =
  | 'serum'
  | 'lipstick'
  | 'highlighter'
  | 'lacquer'
  | 'souffle'
  | 'compact';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  finish: string;
  note: string;
  price: number;
  volume: string;
  vessel: VesselType;
  image: string;
  shades: ProductShade[];
}

export interface ConsultationService {
  id: string;
  number: string;
  title: string;
  duration: string;
  priceLabel: string;
  priceValue: number;
  summary: string;
}

export interface AtelierStudio {
  id: string;
  city: string;
  address: string;
}

export const ATELIER_IMAGE =
  '/src/assets/images/atelier_still_life_1796568994920.jpg';

export const HERO_LOOKS: HeroLook[] = [
  {
    id: 'look-rose-3d',
    indexLabel: '01 / 05',
    lookName: 'Rose Quartz Metallic',
    headline: 'Sculpted',
    italicWord: 'Radiance.',
    image: heroRoseImg,
    alt: '3D CGI beauty render with rose-gold metallic eyeshadow, sharp winged eyeliner, sculpted pink blush, and lacquered rose lips on a vibrant pink-white gradient',
    featuredProductId: 'prod-lip-veil',
    featuredShadeIndex: 0,
    ambientGlow: 'from-[#FF6B9D] via-[#FFA8C7] to-[#FFFFFF]',
  },
  {
    id: 'look-plum-3d',
    indexLabel: '02 / 05',
    lookName: 'Champagne & Plum',
    headline: 'Molten',
    italicWord: 'Sculpt.',
    image: '/src/assets/images/hero_cgi_3d_plum_1796570151126.jpg',
    alt: '3D CGI beauty render of a Black woman with metallic gold-bronze eyeshadow, intense rose-gold cheekbone glow, and glossy plum-magenta lips on a vibrant pink-white gradient',
    featuredProductId: 'prod-highlighter',
    featuredShadeIndex: 1,
    ambientGlow: 'from-[#FF5C93] via-[#FF9EC1] to-[#FFFFFF]',
  },
  {
    id: 'look-coral-3d',
    indexLabel: '03 / 05',
    lookName: 'Duochrome Coral',
    headline: 'Glass',
    italicWord: 'Pigment.',
    image: '/src/assets/images/hero_cgi_3d_coral_1796570151438.jpg',
    alt: '3D CGI beauty render of an East Asian woman with iridescent coral-pink metallic eyeshadow, graphic liner, sculpted pink blush, and glossy coral-red lips on a vibrant pink-white gradient',
    featuredProductId: 'prod-cheek-souffle',
    featuredShadeIndex: 0,
    ambientGlow: 'from-[#FF689B] via-[#FFB3CE] to-[#FFFFFF]',
  },
  {
    id: 'look-crimson-3d',
    indexLabel: '04 / 05',
    lookName: 'Velvet Crimson',
    headline: 'Pure',
    italicWord: 'Dimension.',
    image: '/src/assets/images/hero_cgi_3d_crimson_1796570151771.jpg',
    alt: '3D CGI beauty render of a Mediterranean woman with smoky bronze-chrome eyeshadow, sculpted rosewood contour, and saturated crimson-berry lips on a vibrant pink-white gradient',
    featuredProductId: 'prod-lip-veil',
    featuredShadeIndex: 2,
    ambientGlow: 'from-[#FF5F96] via-[#FFA9C8] to-[#FFFFFF]',
  },
  {
    id: 'look-fuchsia-3d',
    indexLabel: '05 / 05',
    lookName: 'Mauve Pearl Lustre',
    headline: 'Luminous',
    italicWord: 'Form.',
    image: '/src/assets/images/hero_cgi_3d_fuchsia_1796570152493.jpg',
    alt: '3D CGI beauty render of a South Asian woman with mauve-pink metallic eyeshadow, winged kohl liner, pearl cheekbone sheen, and glossy berry-pink lips on a vibrant pink-white gradient',
    featuredProductId: 'prod-cheek-souffle',
    featuredShadeIndex: 3,
    ambientGlow: 'from-[#FF659A] via-[#FFB2CE] to-[#FFFFFF]',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-serum-tint',
    name: 'Lumière Botanical Serum Tint',
    category: 'Complexion',
    finish: 'Dewy Second Skin',
    note: 'Squalane and white peony elixir for breathable, light-catching coverage.',
    price: 68,
    volume: '30 ml',
    vessel: 'serum',
    image: '/src/assets/images/prod_serum_bottle_1796571113459.jpg',
    shades: [
      { name: 'Porcelain 01', hex: '#F2DEC9', sheenHex: '#FAF0E4' },
      { name: 'Oat Silk 02', hex: '#E1C1A3', sheenHex: '#F3DFCA' },
      { name: 'Warm Amber 03', hex: '#B9845C', sheenHex: '#D8A67E' },
      { name: 'Deep Espresso 04', hex: '#6E452F', sheenHex: '#8C5C42' },
    ],
  },
  {
    id: 'prod-lip-veil',
    name: 'Voile Satin Lip Colour',
    category: 'Lips',
    finish: 'Cashmere Satin',
    note: 'Cushion-soft botanical pigments with zero-drag satin luminosity.',
    price: 42,
    volume: '3.5 g',
    vessel: 'lipstick',
    image: '/src/assets/images/prod_lipstick_sculpt_1796571115193.jpg',
    shades: [
      { name: 'Petal Rose', hex: '#C97B78', sheenHex: '#E09E9B' },
      { name: 'Terracotta Veil', hex: '#C67054', sheenHex: '#DF9177' },
      { name: 'Muted Crimson', hex: '#9E2B2F', sheenHex: '#BD4B4F' },
      { name: 'Plum Mauve', hex: '#7E4152', sheenHex: '#9E5D6E' },
    ],
  },
  {
    id: 'prod-highlighter',
    name: 'Nacre Glass Highlighter',
    category: 'Complexion',
    finish: 'Pearl Glow',
    note: 'Micro-milled mineral pearls suspended in weightless translucent balm.',
    price: 54,
    volume: '15 ml',
    vessel: 'highlighter',
    image: '/src/assets/images/prod_highlighter_glass_1796571115316.jpg',
    shades: [
      { name: 'Champagne Dew', hex: '#EFE0CA', sheenHex: '#FFF8EE' },
      { name: 'Sunlit Bronze', hex: '#C79660', sheenHex: '#E4BA89' },
      { name: 'Rose Quartz', hex: '#E6BDB7', sheenHex: '#F7DCD7' },
    ],
  },
  {
    id: 'prod-eye-lacquer',
    name: 'Satin Ink Eye Lacquer',
    category: 'Eyes',
    finish: 'Soft Kohl',
    note: 'Effortless lash-line definition with silky, smudge-resistant wear.',
    price: 36,
    volume: '2.2 ml',
    vessel: 'lacquer',
    image: '/src/assets/images/prod_eye_lacquer_1796571115180.jpg',
    shades: [
      { name: 'Obsidian', hex: '#1F1C1A', sheenHex: '#433D39' },
      { name: 'Warm Taupe', hex: '#7B675B', sheenHex: '#9B8679' },
      { name: 'Espresso', hex: '#442D23', sheenHex: '#634639' },
    ],
  },
  {
    id: 'prod-cheek-souffle',
    name: 'Velour Cheek Soufflé',
    category: 'Cheeks',
    finish: 'Blurred Matte',
    note: 'Whipped cream-to-silk tint that melts seamlessly into bare skin.',
    price: 44,
    volume: '8 g',
    vessel: 'souffle',
    image: '/src/assets/images/prod_cheek_souffle_1796571115642.jpg',
    shades: [
      { name: 'Apricot Silk', hex: '#D98E76', sheenHex: '#ECA893' },
      { name: 'Rosewood', hex: '#B46967', sheenHex: '#CE8684' },
      { name: 'Warm Fig', hex: '#944D50', sheenHex: '#B1686B' },
      { name: 'Berry Mist', hex: '#763B4B', sheenHex: '#945466' },
    ],
  },
  {
    id: 'prod-finishing-powder',
    name: 'Soie Finishing Powder',
    category: 'Complexion',
    finish: 'Airy Veil',
    note: 'Finely milled silk-cellulose veil that softens light without dulling glow.',
    price: 58,
    volume: '10 g',
    vessel: 'compact',
    image: '/src/assets/images/prod_finishing_compact_1796571116820.jpg',
    shades: [
      { name: 'Translucent', hex: '#F3ECE3', sheenHex: '#FCF8F3' },
      { name: 'Soft Ochre', hex: '#DFC5A7', sheenHex: '#EFE0CA' },
      { name: 'Rich Cocoa', hex: '#8F6447', sheenHex: '#AD8061' },
    ],
  },
  {
    id: 'prod-lip-glaze',
    name: 'Caresse Peptide Lip Glaze',
    category: 'Lips',
    finish: 'Mirror Gloss',
    note: 'Cushioning botanical peptide glaze with translucent rose-petal shine.',
    price: 34,
    volume: '10 ml',
    vessel: 'lacquer',
    image: '/src/assets/images/prod_lip_glaze_1796572538980.jpg',
    shades: [
      { name: 'Petal Glaze', hex: '#D88192', sheenHex: '#F3B4C0' },
    ],
  },
  {
    id: 'prod-lip-pencil',
    name: 'Éclat Lip Sculpt Pencil',
    category: 'Lips',
    finish: 'Soft Matte',
    note: 'Creamy jojoba-wax contour pencil for natural, feathered lip definition.',
    price: 28,
    volume: '1.2 g',
    vessel: 'lacquer',
    image: '/src/assets/images/prod_lip_pencil_1796572539349.jpg',
    shades: [
      { name: 'Rosewood Nude', hex: '#BC8177', sheenHex: '#D7A39B' },
    ],
  },
  {
    id: 'prod-mascara-noir',
    name: 'Sculpt Mascara Noir',
    category: 'Eyes',
    finish: 'Lifted Satin',
    note: 'Weightless carbon-silk lengthening formula with precision curved brush.',
    price: 38,
    volume: '9 ml',
    vessel: 'lacquer',
    image: '/src/assets/images/prod_mascara_noir_1796572540006.jpg',
    shades: [
      { name: 'Noir Intense', hex: '#161412', sheenHex: '#35312D' },
    ],
  },
  {
    id: 'prod-eye-quad',
    name: 'Ombre Crème Eye Quad',
    category: 'Eyes',
    finish: 'Metallic & Velvet',
    note: 'Four harmonized mineral-silk shades in pearl, rose gold, bronze, and taupe.',
    price: 64,
    volume: '6 g',
    vessel: 'compact',
    image: '/src/assets/images/prod_eye_quad_1796572539771.jpg',
    shades: [
      { name: 'Lumière Quartet', hex: '#C48A77', sheenHex: '#E5BCA7' },
    ],
  },
  {
    id: 'prod-bronzing-veil',
    name: 'Soleil Bronzing Veil',
    category: 'Cheeks',
    finish: 'Sunlit Silk',
    note: 'Micro-milled terracotta mineral bronzer for seamless warmth.',
    price: 52,
    volume: '12 g',
    vessel: 'compact',
    image: '/src/assets/images/prod_bronzing_veil_1796572540714.jpg',
    shades: [
      { name: 'Warm Terracotta', hex: '#C07F5B', sheenHex: '#DDA17F' },
    ],
  },
  {
    id: 'prod-cheek-tint',
    name: 'Rosée Liquid Cheek Tint',
    category: 'Cheeks',
    finish: 'Dewy Flush',
    note: 'Featherlight serum-blush emulsion that blends effortlessly into skin.',
    price: 40,
    volume: '14 ml',
    vessel: 'serum',
    image: '/src/assets/images/prod_cheek_tint_1796572540493.jpg',
    shades: [
      { name: 'Rosewater', hex: '#D47380', sheenHex: '#EC9CA7' },
    ],
  },
];

export const CONSULTATION_SERVICES: ConsultationService[] = [
  {
    id: 'svc-shade',
    number: '01.',
    title: 'Shade & Skin Analysis',
    duration: '30 min',
    priceLabel: 'Complimentary',
    priceValue: 0,
    summary: 'Precision undertone matching and minimalist capsule curation.',
  },
  {
    id: 'svc-editorial',
    number: '02.',
    title: 'Editorial Glow Session',
    duration: '60 min',
    priceLabel: '$95',
    priceValue: 95,
    summary: 'Full luminous complexion ritual tailored with our senior artist.',
  },
  {
    id: 'svc-bridal',
    number: '03.',
    title: 'Bridal & Occasion Atelier',
    duration: '90 min',
    priceLabel: '$160',
    priceValue: 160,
    summary: 'Bespoke long-wear artistry and custom shade formulation trial.',
  },
];

export const ATELIER_STUDIOS: AtelierStudio[] = [
  {
    id: 'paris',
    city: 'Paris',
    address: '24 Rue Saint-Honoré',
  },
  {
    id: 'ny',
    city: 'New York',
    address: '118 Mercer Street',
  },
  {
    id: 'virtual',
    city: 'Virtual',
    address: 'Private Video Suite',
  },
];
