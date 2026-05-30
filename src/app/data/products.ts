export type Category = 'ropa' | 'suplementos' | 'accesorios';
export type FilterType = 'todos' | Category | 'promos';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: Category;
  badge?: string;
  promo?: boolean;
}

export function getProductSizes(p: Product): string[] | undefined {
  if (p.category === 'ropa') return ['XS', 'S', 'M', 'L', 'XL'];
  if ([28, 96].includes(p.id))  return ['S', 'M', 'L', 'XL'];   // guantes
  if ([87, 88].includes(p.id))  return ['S/M', 'L/XL'];          // gorras
  if (p.id === 75)              return ['S/M', 'M/L'];            // smartwatch
  return undefined;
}

export const badgeColor: Record<string, string> = {
  TOP: '#FF0000',
  NEW: '#00C896',
  HOT: '#FF6B00',
  SET: '#7B61FF',
};

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600`;

export const allProducts: Product[] = [

  // ─── ROPA DEPORTIVA (26 productos) ───────────────────────────────────────────
  { id: 1,  name: 'Camiseta Oversized "Alfa"',         price: 25.00, category: 'ropa', badge: 'TOP',
    image: img('1575898311302-0d04de38c259') },
  { id: 2,  name: 'Short Entrenamiento "Guerra"',       price: 25.00, category: 'ropa',
    image: img('1765226343530-e61c653a79ea') },
  { id: 3,  name: 'Tank Top "Esqueleto"',               price: 22.00, category: 'ropa',
    image: img('1647438174616-7bc61ca38455') },
  { id: 4,  name: 'Hoodie Performance "Shadow"',        price: 36.00, originalPrice: 45.00, category: 'ropa', badge: 'NEW', promo: true,
    image: img('1572877819688-20e3a73b42bf') },
  { id: 5,  name: 'Camiseta Dry-Fit "Bestia"',          price: 25.00, category: 'ropa',
    image: img('1747213848474-b89023221e20') },
  { id: 6,  name: 'Leggings Compresión "Power"',        price: 35.00, category: 'ropa',
    image: img('1617085606193-6b17105cff2a') },
  { id: 7,  name: 'Jogger Atlético "Titan"',            price: 38.00, category: 'ropa',
    image: img('1624378439575-d8705ad7ae80') },
  { id: 8,  name: 'Chaqueta Deportiva "Apex"',          price: 44.00, originalPrice: 55.00, category: 'ropa', badge: 'HOT', promo: true,
    image: img('1605296866699-4bc5e3300d11') },
  { id: 9,  name: 'Top Deportivo "Flex"',               price: 28.00, category: 'ropa',
    image: img('1597586740347-a5a9d9a93e85') },
  { id: 10, name: 'Tank Top "Warrior"',                 price: 22.00, category: 'ropa',
    image: img('1605518216938-7c31b7b14ad0') },
  { id: 11, name: 'Conjunto Fitness "Elite"',           price: 51.00, originalPrice: 60.00, category: 'ropa', badge: 'SET', promo: true,
    image: img('1597586740716-27ca9e73029a') },
  { id: 12, name: 'Hoodie "Rage" Zip-Up',               price: 48.00, category: 'ropa',
    image: img('1725813961638-09dd4fc677a7') },
  { id: 13, name: 'Camiseta Compresiva "Forge"',        price: 30.00, category: 'ropa',
    image: img('1758223521209-f70658aa6bb6') },
  { id: 38, name: 'Pantalón Cargo "Stealth"',           price: 42.00, category: 'ropa',
    image: img('1583248369069-9d91f1640fe6') },
  { id: 39, name: 'Bra Deportivo "Iron"',               price: 26.00, category: 'ropa',
    image: img('1581091226825-a6a2a5aee158') },
  { id: 40, name: 'Camiseta Térmica "Arctic"',          price: 32.00, category: 'ropa', badge: 'NEW',
    image: img('1517836357463-d25dfeac3438') },
  { id: 41, name: 'Shorts Compresivos "Blade"',         price: 22.00, originalPrice: 28.00, category: 'ropa', promo: true,
    image: img('1593164842264-854604db2260') },
  { id: 42, name: 'Hoodie Cropped "Femme"',             price: 33.00, originalPrice: 44.00, category: 'ropa', promo: true,
    image: img('1554568218-0f1715e72254') },
  { id: 43, name: 'Chaqueta Cortavientos "Storm"',      price: 58.00, category: 'ropa', badge: 'HOT',
    image: img('1607082348824-0a96f2a4b9da') },
  { id: 44, name: 'Mallas Deportivas "Volt"',           price: 26.00, originalPrice: 33.00, category: 'ropa', promo: true,
    image: img('1506629082955-511b1aa562c8') },
  { id: 45, name: 'Camiseta "Endurance" Manga Larga',   price: 27.00, category: 'ropa',
    image: img('1552674605-db6ffd4facb5') },
  { id: 46, name: 'Top Cropped "Phantom"',              price: 24.00, category: 'ropa',
    image: img('1536922246289-88c42f957773') },
  { id: 47, name: 'Leggings "Matrix"',                  price: 36.00, category: 'ropa', badge: 'NEW',
    image: img('1552895638-f7fe08d2f7d5') },
  { id: 48, name: 'Conjunto Yoga "Zen"',                price: 55.00, category: 'ropa', badge: 'SET',
    image: img('1548690312-e3b507d8c110') },
  { id: 49, name: 'Camiseta Sin Costuras "Raw"',        price: 29.00, category: 'ropa',
    image: img('1515886657613-9f3515b0c78f') },
  { id: 50, name: 'Sudadera "Vortex"',                  price: 28.00, originalPrice: 40.00, category: 'ropa', promo: true,
    image: img('1518611012118-696072aa579a') },

  // ─── SUPLEMENTOS DEPORTIVOS (24 productos) ───────────────────────────────────
  { id: 14, name: 'Whey Protein "Alpha" 2lb',          price: 36.00, originalPrice: 45.00, category: 'suplementos', badge: 'TOP', promo: true,
    image: img('1693996045300-521e9d08cabc') },
  { id: 15, name: 'Creatina Monohidratada 300g',        price: 30.00, category: 'suplementos',
    image: img('1693996045899-7cf0ac0229c7') },
  { id: 16, name: 'Pre-Entreno "Rage" 300g',            price: 28.00, originalPrice: 35.00, category: 'suplementos', badge: 'NEW', promo: true,
    image: img('1693996046865-19217d179161') },
  { id: 17, name: 'BCAA Recovery 400g',                 price: 28.00, category: 'suplementos',
    image: img('1704650311140-aba27da8623d') },
  { id: 18, name: 'Proteína Aislada "Pure" 2lb',        price: 55.00, category: 'suplementos',
    image: img('1693996045838-980674653385') },
  { id: 19, name: 'Multivitamínico Deportivo 90 caps',  price: 22.00, category: 'suplementos',
    image: img('1704650311481-a3cd10c5b3fb') },
  { id: 20, name: 'Ganador de Masa "Bulk" 4lb',         price: 65.00, category: 'suplementos', badge: 'HOT',
    image: img('1704650312191-005ab02786f5') },
  { id: 21, name: 'Proteína Vegana 2lb',                price: 48.00, category: 'suplementos',
    image: img('1704650311190-7eeb9c4f6e11') },
  { id: 22, name: 'Quemador "Thermo Pro" 60 caps',      price: 32.00, category: 'suplementos',
    image: img('1693996045369-781799bbaea0') },
  { id: 23, name: 'Electrolitos "Hydra" 30 sobres',     price: 18.00, category: 'suplementos',
    image: img('1584116831289-e53912463c35') },
  { id: 24, name: 'Colágeno Deportivo 300g',            price: 26.00, category: 'suplementos',
    image: img('1578762560042-46ad127c95ea') },
  { id: 25, name: 'Barras Proteicas x12 "Alfa Bar"',    price: 24.00, category: 'suplementos', badge: 'NEW',
    image: img('1490645935967-10de6ba17061') },
  { id: 51, name: 'Caseína Nocturna "Dream" 2lb',       price: 52.00, category: 'suplementos', badge: 'TOP',
    image: img('1774793476275-6405438753d6') },
  { id: 52, name: 'Glutamina "Recover" 300g',           price: 17.00, originalPrice: 22.00, category: 'suplementos', badge: 'NEW', promo: true,
    image: img('1617093727343-374698b1b08d') },
  { id: 53, name: 'Omega-3 Premium 90 caps',            price: 20.00, category: 'suplementos',
    image: img('1598300042247-d088f8ab3a91') },
  { id: 54, name: 'Proteína de Arroz 2lb',              price: 40.00, category: 'suplementos',
    image: img('1775199603078-e1d964929e10') },
  { id: 55, name: 'ZMA "Nocturne" 90 caps',             price: 24.00, category: 'suplementos',
    image: img('1498837167922-ddd27525d352') },
  { id: 56, name: 'Té Verde Termogénico 60 caps',       price: 12.00, originalPrice: 18.00, category: 'suplementos', promo: true,
    image: img('1504674900247-0877df9cc836') },
  { id: 57, name: 'L-Carnitina Líquida 500ml',          price: 28.00, category: 'suplementos', badge: 'HOT',
    image: img('1701859077592-b8650b591547') },
  { id: 58, name: 'Creatina HCL 200g',                  price: 32.00, category: 'suplementos',
    image: img('1607619056574-7b8d3ee536b2') },
  { id: 59, name: 'Aminoácidos Esenciales EAA 400g',    price: 26.00, category: 'suplementos',
    image: img('1472396961693-142e6e269027') },
  { id: 60, name: 'Vitamina C 1000mg 120 caps',         price: 16.00, category: 'suplementos',
    image: img('1414235077428-338989a2e8c0') },
  { id: 61, name: 'Kit Volumen + Fuerza',               price: 71.00, originalPrice: 95.00, category: 'suplementos', badge: 'SET', promo: true,
    image: img('1594381898411-846e7d193883') },
  { id: 62, name: 'Colágeno + Vitamina C 200g',         price: 28.00, category: 'suplementos',
    image: img('1512621776951-a57141f2eefd') },

  // ─── ACCESORIOS FITNESS (24 productos) ───────────────────────────────────────
  { id: 26, name: 'Mancuernas Ajustables 20kg',         price: 55.00, originalPrice: 65.00, category: 'accesorios', badge: 'TOP', promo: true,
    image: img('1576678927484-cc907957088c') },
  { id: 27, name: 'Bandas de Resistencia x5',           price: 18.00, category: 'accesorios',
    image: img('1515775538093-d2d95c5ee4f5') },
  { id: 28, name: 'Guantes Entrenamiento "Grip"',       price: 22.00, category: 'accesorios',
    image: img('1557127972-1c446ea89ea5') },
  { id: 29, name: 'Correa Lumbar Premium',              price: 40.00, category: 'accesorios',
    image: img('1544033527-b192daee1f5b') },
  { id: 30, name: 'Shaker "Alpha" 700ml',               price: 12.00, category: 'accesorios',
    image: img('1638536532686-d610adfc8e5c') },
  { id: 31, name: 'Cinturón Levantamiento "Beast"',     price: 55.00, category: 'accesorios', badge: 'HOT',
    image: img('1534438327276-14e5300c3a48') },
  { id: 32, name: 'Rodilleras Deportivas x2',           price: 28.00, category: 'accesorios',
    image: img('1562771242-a02d9090c90c') },
  { id: 33, name: 'Muñequeras "Force" x2',              price: 14.00, category: 'accesorios',
    image: img('1770734265410-0c686b750f0f') },
  { id: 34, name: 'Cuerda de Saltar Speed',             price: 16.00, category: 'accesorios',
    image: img('1603698819488-03c6e857d280') },
  { id: 35, name: 'Tapete de Yoga "Flow" 6mm',          price: 32.00, category: 'accesorios',
    image: img('1583454110551-21f2fa2afe61') },
  { id: 36, name: 'Foam Roller "Recovery"',             price: 25.00, category: 'accesorios', badge: 'NEW',
    image: img('1603077492340-e6e62b2a688b') },
  { id: 37, name: 'Straps para Pesas x2',               price: 10.00, category: 'accesorios',
    image: img('1636124883069-52aef60095f1') },
  { id: 63, name: 'Bolso Deportivo "Alfa Bag"',         price: 35.00, category: 'accesorios', badge: 'NEW',
    image: img('1598289431512-b97b0917affc') },
  { id: 64, name: 'Botella Térmica "Steel" 1L',         price: 16.00, originalPrice: 22.00, category: 'accesorios', promo: true,
    image: img('1593476550610-87baa860004a') },
  { id: 65, name: 'Chaleco con Peso 10kg',              price: 55.00, category: 'accesorios', badge: 'HOT',
    image: img('1558618666-fcd25c85cd64') },
  { id: 66, name: 'Garra Dominadas "Grip Pro"',         price: 18.00, category: 'accesorios',
    image: img('1762744827085-7c1a2573ecdb') },
  { id: 67, name: 'Rodillo de Masaje "Trigger"',        price: 48.00, category: 'accesorios', badge: 'TOP',
    image: img('1571019613454-1cb2f99b2d8b') },
  { id: 68, name: 'Kettlebell 16kg',                    price: 45.00, category: 'accesorios',
    image: img('1632077804406-188472f1a810') },
  { id: 69, name: 'Kit Inicio Fitness',                 price: 49.00, originalPrice: 70.00, category: 'accesorios', badge: 'SET', promo: true,
    image: img('1509833903111-9cb142f644e4') },
  { id: 70, name: 'Barra Olímpica 20kg',                price: 95.00, category: 'accesorios', badge: 'TOP',
    image: img('1649789248266-ef1c7f744f6f') },
  { id: 71, name: 'Cuerda de Batalla 9m',               price: 38.00, category: 'accesorios',
    image: img('1571019614242-c5c5dee9f50b') },
  { id: 72, name: 'Ab Roller "Core"',                   price: 22.00, category: 'accesorios',
    image: img('1571019613576-2b22c76fd955') },
  { id: 73, name: 'Plancha Fitness Multi-Agarre',       price: 28.00, category: 'accesorios',
    image: img('1682048682610-20a91f10b29c') },
  { id: 74, name: 'Tobilleras con Peso 2kg x2',         price: 24.00, category: 'accesorios',
    image: img('1541534741688-6078c6bfb5c5') },

  // ─── NUEVA COLECCIÓN — ropa deportiva 2026 (home exclusivo) ─────────────
  // Hombres
  { id: 79, name: 'Camiseta Deportiva Hombre',         price: 32.00, category: 'ropa', badge: 'NEW',
    image: img('1575898311302-0d04de38c259') },
  { id: 80, name: 'Tank Top Hombre',                   price: 28.00, category: 'ropa', badge: 'NEW',
    image: img('1647438174616-7bc61ca38455') },
  { id: 81, name: 'Short Deportivo Hombre',            price: 25.00, category: 'ropa', badge: 'NEW',
    image: img('1765226343530-e61c653a79ea') },
  { id: 82, name: 'Jogger Hombre',                     price: 40.00, category: 'ropa', badge: 'NEW',
    image: img('1624378439575-d8705ad7ae80') },
  { id: 83, name: 'Hoodie Hombre',                     price: 48.00, category: 'ropa', badge: 'NEW',
    image: img('1725813961638-09dd4fc677a7') },
  // Mujeres
  { id: 84, name: 'Top Deportivo Mujer',               price: 26.00, category: 'ropa', badge: 'NEW',
    image: img('1597586740347-a5a9d9a93e85') },
  { id: 85, name: 'Leggings Mujer',                    price: 38.00, category: 'ropa', badge: 'NEW',
    image: img('1617085606193-6b17105cff2a') },
  { id: 86, name: 'Conjunto Fitness Mujer',            price: 58.00, category: 'ropa', badge: 'NEW',
    image: img('1597586740716-27ca9e73029a') },

  // ─── ACCESORIOS TECH ─────────────────────────────────────────────────────
  { id: 75, name: 'Smartwatch Fitness "Pulse"',        price: 89.00, originalPrice: 120.00, category: 'accesorios', badge: 'HOT', promo: true,
    image: img('1523275335684-37898b6baf30') },

  // ─── GORRAS DEPORTIVAS ────────────────────────────────────────────────────
  { id: 87, name: 'Gorra Deportiva "Run Cap"',          price: 15.00, category: 'accesorios', badge: 'NEW',
    image: img('1605300287659-9ca1a156d7c8') },
  { id: 88, name: 'Gorra Snapback "Alpha"',             price: 18.00, category: 'accesorios',
    image: img('1691256676359-20e5c6d4bc92') },

  // ─── MOCHILAS GYM ─────────────────────────────────────────────────────────
  { id: 89, name: 'Mochila Gym "Pro Pack" 30L',         price: 45.00, originalPrice: 60.00, category: 'accesorios', badge: 'TOP', promo: true,
    image: img('1622260614153-03223fb72052') },
  { id: 90, name: 'Mochila Deportiva "Trail" 25L',      price: 38.00, category: 'accesorios',
    image: img('1535879335191-618713ec3e3f') },

  // ─── AUDÍFONOS DEPORTIVOS ─────────────────────────────────────────────────
  { id: 91, name: 'Audífonos "BeatRun" TWS',            price: 55.00, originalPrice: 75.00, category: 'accesorios', badge: 'HOT', promo: true,
    image: img('1505740420928-5e560c06d30e') },
  { id: 92, name: 'Audífonos Sport Bluetooth',          price: 35.00, category: 'accesorios',
    image: img('1484704849700-f032a568e944') },

  // ─── BOLSO DEPORTIVO EXTRA ────────────────────────────────────────────────
  { id: 93, name: 'Bolso Duffle "Iron Bag" 40L',        price: 42.00, category: 'accesorios',
    image: img('1768929096133-1748d1fe5944') },

  // ─── SHAKER EXTRA ─────────────────────────────────────────────────────────
  { id: 94, name: 'Shaker "Pro Mix" 900ml',             price: 14.00, category: 'accesorios',
    image: img('1581009137042-c552e485697a') },

  // ─── BOTELLA TÉRMICA EXTRA ────────────────────────────────────────────────
  { id: 95, name: 'Botella Insulated "Frost" 750ml',    price: 19.00, category: 'accesorios',
    image: img('1530541930197-ff16ac917b0e') },

  // ─── GUANTES GYM EXTRA ────────────────────────────────────────────────────
  { id: 96, name: 'Guantes "PowerGrip" con Muñequera', price: 26.00, category: 'accesorios',
    image: img('1582552938357-32b906df40cb') },

  // ─── BANDAS ELÁSTICAS EXTRA ───────────────────────────────────────────────
  { id: 97, name: 'Bandas "Heavy Duty" x3',             price: 22.00, category: 'accesorios',
    image: img('1584735935682-2f2b69dff9d2') },
];

export const newCollectionIds = [79, 80, 81, 82, 83, 84, 85, 86];

// Grid 3×2: fila 1 → Camiseta, Hoodie, Jogger | fila 2 → Whey, Creatina, Smartwatch
export const featuredIds = [1, 4, 7, 14, 15, 75];
