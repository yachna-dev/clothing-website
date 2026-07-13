/* ============================================================
   Clover Lane — product catalogue & tiny illustration engine
   ============================================================ */

const CATEGORIES = ["Dresses", "Tops", "Bottoms", "Outerwear", "Accessories"];

const SIZES = ["XS", "S", "M", "L", "XL"];

// simple palette used across the illustrated product "photos"
const PALETTE = {
  blush: "#F0B8C1",
  sage: "#A9C0A0",
  butter: "#F3CE72",
  clay: "#D98E73",
  plum: "#8C6B87",
  cream: "#F8EFE3",
  sky: "#A9C7D8",
  berry: "#C2617D",
  moss: "#7C9473",
  sand: "#E3C39A"
};

const PATTERNS = ["plain", "stripe", "dot", "heart", "daisy"];

function P(id, name, category, price, color, pattern, sizes, desc, badge, rating, image) {
  return { id, name, category, price, color, pattern, sizes: sizes || SIZES, desc, badge: badge || null, rating: rating || 4.5, image: image || null };
}

const PRODUCTS = [
  // ---------------- Dresses ----------------
  P(1,"Sunday Picnic Dress","Dresses",64,PALETTE.blush,"daisy",SIZES,"A breezy midi dress with a gathered waist, perfect for golden-hour picnics and iced tea.", "Bestseller", 4.8, "Images/dress-01.webp"),
  P(2,"Meadow Wrap Dress","Dresses",71,PALETTE.sage,"plain",SIZES,"Soft wrap silhouette that ties at the waist, cut from a lightweight cotton blend.", null, 4.6, "Images/dress-02.webp"),
  P(3,"Strawberry Sundress","Dresses",49,PALETTE.berry,"heart",SIZES,"Sleeveless red sundress with a neckline and a flirty flared hem.", "New", 4.7, "Images/dress-03.webp"),
  P(4,"Pastel Bodycon Short Dress","Dresses",82,PALETTE.clay,"stripe",SIZES,"Long-sleeve bodycon dress with mix of cozy colors, cozy for crisp mornings.", null, 4.5, "Images/dress-04.webp"),
  P(5,"Lilac Linen Slip","Dresses",60,PALETTE.plum,"plain",SIZES,"Bias-cut linen lavender slip dress that drapes beautifully, dress up or down.", null, 4.4, "Images/dress-05.webp"),
  P(6,"Daisy Chain Babydoll","Dresses",58,PALETTE.cream,"daisy",SIZES,"Puff-sleeve babydoll dress with a smocked bodice, effortlessly sweet.", "Bestseller", 4.9, "Images/dress-06.webp"),
  P(7,"Golden Hour Maxi","Dresses",85,PALETTE.butter,"plain",SIZES,"Floor-length maxi with a subtle shimmer, made for sunset walks.", null, 4.6, "Images/dress-07.webp"),
  P(8,"Peppermint Pinafore","Dresses",60,PALETTE.sky,"stripe",SIZES,"Layer-friendly pinafore dress with adjustable straps.", null, 4.3, "Images/dress-08.webp"),
  P(9,"Rosewater Tea Dress","Dresses",71,PALETTE.blush,"plain",SIZES,"Vintage-inspired tea dress with a collared neckline and covered buttons.", "Sale", 4.7, "Images/dress-09.webp"),
  P(10,"Clover Field Skater Dress","Dresses",56,PALETTE.moss,"dot",SIZES,"Fit-and-flare skater dress that twirls just right.", null, 4.5, "Images/dress-10.webp"),

  // ---------------- Tops ----------------
  P(11,"V-neck Tank Crop Top","Tops",42,PALETTE.butter,"plain",SIZES,"Perfect fit for summers and for girls outing.", "Bestseller", 4.7, "Images/top-01.jpg"),
  P(12,"Gingham Picnic Red top","Tops",28,PALETTE.blush,"stripe",SIZES,"Soft cotton tee with a relaxed fit, made for everyday layering.", null, 4.4, "Images/top-02.jpg"),
  P(13,"Sage Garden Cardigan Top","Tops",46,PALETTE.sage,"plain",SIZES,"Cropped knit Cardigon top that pairs perfectly with high-waisted bottoms.", null, 4.5, "Images/top-03.webp"),
  P(14,"Petal Puff-Sleeve Top","Tops",38,PALETTE.berry,"daisy",SIZES,"Fitted crop top with dramatic puff sleeves and a sweetheart neckline.", "New", 4.6, "Images/top-04.webp"),
  P(15,"Sunday Stripe Sweater","Tops",52,PALETTE.sky,"stripe",SIZES,"Chunky Black and White knit sweater in soft stripes, cozy without the bulk.", null, 4.8, "Images/top-05.webp"),
  P(16,"Meringue Ruffle Blouse","Tops",44,PALETTE.cream,"dot",SIZES,"Ruffle-trim blouse with dainty pearl buttons.", null, 4.3, "Images/top-06.webp"),
  P(17,"Clover Cropped Tank","Tops",26,PALETTE.moss,"plain",SIZES,"Ribbed cropped tank, a warm-weather staple.", null, 4.4, "Images/top-07.webp"),
  P(18,"Honeybee Wrap Top","Tops",40,PALETTE.clay,"dot",SIZES,"Surplice wrap top with a flattering tie-side detail.", "Sale", 4.5, "Images/top-08.webp"),
  P(19,"Oversized T-Shirt","Tops",48,PALETTE.plum,"heart",SIZES,"Relaxed t-short for daily wear, wear as a crop top also by tucking it.", null, 4.6, "Images/top-09.webp"),
  P(20,"Morning Dew Camisole","Tops",30,PALETTE.sand,"plain",SIZES,"Silky camisole with adjustable straps, an everyday layering piece.", null, 4.2, "Images/top-10.webp"),

  // ---------------- Bottoms ----------------
  P(21,"Wildflower Wide-Leg Denim","Bottoms",58,PALETTE.sage,"plain",SIZES,"High-waisted wide-leg Denim with deep pockets.", "Bestseller", 4.7, "Images/bottom-01.jpg"),
  P(22,"Sports/GYM Shorts","Bottoms",34,PALETTE.berry,"heart",SIZES,"Cotton shorts with a cuffed hem and a cute contrast waistband.", null, 4.4, "Images/bottom-02.webp"),
  P(23,"Cloud Cotton Joggers","Bottoms",44,PALETTE.cream,"plain",SIZES,"Ultra-soft joggers with a ribbed cuff, made for lazy Sundays.", null, 4.6, "Images/bottom-03.webp"),
  P(24,"Daisy Denim Skirt","Bottoms",50,PALETTE.sky,"daisy",SIZES,"A-line denim skirt with a button front and top-stitched detail.", "New", 4.5, "Images/bottom-04.webp"),
  P(25,"Meadow Midi Skirt","Bottoms",46,PALETTE.moss,"plain",SIZES,"Flowy midi skirt with an elastic waist, twirls beautifully.", null, 4.6, "Images/bottom-05.webp"),
  P(26,"Buttercream Palazzo Pants","Bottoms",56,PALETTE.butter,"stripe",SIZES,"Flowy palazzo pants with a wide, breezy leg.", null, 4.3, "Images/bottom-06.webp"),
  P(27,"Peach Blossom Bike Shorts","Bottoms",26,PALETTE.clay,"dot",SIZES,"Stretchy bike shorts, soft and squat-proof.", null, 4.5, "Images/bottom-07.webp"),
  P(28,"Lilac Linen Pants","Bottoms",60,PALETTE.plum,"plain",SIZES,"Tapered linen pants with a paperbag waist.", "Sale", 4.4, "Images/bottom-08.webp"),
  P(29,"Picnic Plaid Mini Skirt","Bottoms",38,PALETTE.blush,"stripe",SIZES,"Pleated mini skirt in a soft plaid, pairs with everything.", null, 4.6, "Images/bottom-09.webp"),
  P(30,"Clover Corduroy Trousers","Bottoms",62,PALETTE.sand,"plain",SIZES,"Straight-leg corduroy trousers with a soft brushed finish.", null, 4.5, "Images/bottom-10.webp"),

  // ---------------- Outerwear ----------------
  P(31,"Rosebud Denim Jacket","Outerwear",78,PALETTE.blush,"plain",SIZES,"Classic denim jacket with embroidered rosebud detailing.", "Bestseller", 4.8, "Images/outerwear-01.webp"),
  P(32,"Meadow Trench Coat","Outerwear",120,PALETTE.sage,"plain",SIZES,"Belted trench coat in a soft sage twill.", null, 4.7, "Images/outerwear-02.webp"),
  P(33,"Cinnamon Teddy Coat","Outerwear",98,PALETTE.clay,"plain",SIZES,"Oversized teddy coat, the coziest thing you'll own.", "New", 4.9, "Images/outerwear-03.webp"),
  P(34,"Daisy Chain Cardigan","Outerwear",56,PALETTE.cream,"daisy",SIZES,"Button-up cardigan with a scalloped hem and daisy buttons.", null, 4.6, "Images/outerwear-04.webp"),
  P(35,"Lavender Quilted Vest","Outerwear",64,PALETTE.plum,"plain",SIZES,"Lightweight quilted vest for chilly evenings.", null, 4.3, "Images/outerwear-05.webp"),
  P(36,"Honeybee Bomber Jacket","Outerwear",84,PALETTE.butter,"stripe",SIZES,"Cropped bomber with ribbed cuffs and a soft satin lining.", null, 4.5, "Images/outerwear-06.webp"),
  P(37,"Clover Wool Peacoat","Outerwear",132,PALETTE.moss,"plain",SIZES,"Double-breasted wool-blend peacoat, a timeless staple.", "Sale", 4.7, "Images/outerwear-07.webp"),
  P(38,"Sky Blue Raincoat","Outerwear",70,PALETTE.sky,"dot",SIZES,"Water-resistant raincoat with a cute polka dot lining.", null, 4.4, "Images/outerwear-08.webp"),
  P(39,"Strawberry Milk Puffer","Outerwear",92,PALETTE.berry,"heart",SIZES,"Lightweight puffer jacket that packs down small.", null, 4.6, "Images/outerwear-09.webp"),
  P(40,"Sandy Shore Kimono","Outerwear",58,PALETTE.sand,"plain",SIZES,"Lightweight kimono jacket, perfect for layering.", null, 4.5, "Images/outerwear-10.webp"),

  // ---------------- Accessories ----------------
  P(41,"Gingham Picnic Tote","Accessories",36,PALETTE.blush,"stripe",["One Size"],"Roomy canvas tote with a gingham lining and leather handles.", "Bestseller", 4.8, "Images/access-01.webp"),
  P(42,"Clover Field Scrunchie Set","Accessories",14,PALETTE.sage,"dot",["One Size"],"Set of 3 velvet scrunchies in soft garden tones.", null, 4.6, "Images/access-02.webp"),
  P(43,"Daisy Chain Hair Clips","Accessories",12,PALETTE.cream,"daisy",["One Size"],"Pack of 4 daisy-shaped hair clips.", "New", 4.7, "Images/access-03.webp"),
  P(44,"Sunbeam Straw Hat","Accessories",32,PALETTE.butter,"plain",["One Size"],"Wide-brim straw hat with a ribbon tie.", null, 4.5, "Images/access-04.webp"),
  P(45,"Berrylicious Crossbody Bag","Accessories",48,PALETTE.berry,"plain",["One Size"],"Compact crossbody bag with a gold chain strap.", null, 4.6, "Images/access-05.webp"),
  P(46,"Lavender Silk Scarf","Accessories",26,PALETTE.plum,"plain",["One Size"],"Petite silk scarf, wear on your bag, hair, or neck.", null, 4.4, "Images/access-06.jpg"),
  P(47,"Honeydew Socks Trio","Accessories",16,PALETTE.moss,"stripe",["One Size"],"Set of 3 cozy crew socks in garden colors.", "Sale", 4.5, "Images/access-07.jpg"),
  P(48,"Sky Gingham Umbrella","Accessories",30,PALETTE.sky,"stripe",["One Size"],"Compact umbrella with a cheerful gingham print.", null, 4.3, "Images/access-08.webp"),
  P(49,"Clay Pot Earrings","Accessories",22,PALETTE.clay,"plain",["One Size"],"Hand-painted terracotta hoop earrings.", null, 4.6, "Images/access-09.webp"),
  P(50,"Sandy Woven Belt","Accessories",24,PALETTE.sand,"plain",["S/M","M/L"],"Woven raffia belt, cinches any dress or trouser.", null, 4.4, "Images/access-10.jpg")
];

function getProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

/* ----- tiny cute-illustration engine (no external images needed) ----- */
function categoryPath(category) {
  switch (category) {
    case "Dresses":
      return `<path d="M100 30 L85 60 L60 200 L140 200 L115 60 Z" />
              <path d="M85 60 L60 90 L45 75 L70 45 Z" />
              <path d="M115 60 L140 90 L155 75 L130 45 Z" />
              <circle cx="100" cy="35" r="14" fill="var(--card-bg)" stroke-width="4"/>`;
    case "Tops":
      return `<path d="M70 40 L45 65 L55 90 L75 75 L75 190 L125 190 L125 75 L145 90 L155 65 L130 40 L110 55 L90 55 Z"/>`;
    case "Bottoms":
      return `<path d="M60 40 L60 90 L70 195 L98 195 L100 100 L102 195 L130 195 L140 90 L140 40 Z"/>`;
    case "Outerwear":
      return `<path d="M65 45 L35 75 L48 100 L65 85 L65 195 L135 195 L135 85 L152 100 L165 75 L135 45 L118 58 L82 58 Z"/>
              <line x1="100" y1="70" x2="100" y2="185" stroke-width="3"/>`;
    case "Accessories":
      return `<path d="M60 90 Q60 55 100 55 Q140 55 140 90 L150 190 L50 190 Z"/>
              <path d="M78 90 Q78 65 100 65 Q122 65 122 90" fill="none" stroke-width="6"/>`;
    default:
      return "";
  }
}

function patternOverlay(pattern, id) {
  const uid = "pat" + id;
  switch (pattern) {
    case "stripe":
      return `<pattern id="${uid}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="14" height="7" fill="rgba(255,255,255,0.35)"/>
              </pattern>`;
    case "dot":
      return `<pattern id="${uid}" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="9" cy="9" r="2.6" fill="rgba(255,255,255,0.45)"/>
              </pattern>`;
    case "heart":
      return `<pattern id="${uid}" width="24" height="22" patternUnits="userSpaceOnUse">
                <path d="M12 17 L6 11 a4 4 0 0 1 6-6 a4 4 0 0 1 6 6 Z" fill="rgba(255,255,255,0.5)"/>
              </pattern>`;
    case "daisy":
      return `<pattern id="${uid}" width="26" height="26" patternUnits="userSpaceOnUse">
                <g fill="rgba(255,255,255,0.55)">
                  <circle cx="13" cy="7" r="2.4"/><circle cx="13" cy="19" r="2.4"/>
                  <circle cx="7" cy="13" r="2.4"/><circle cx="19" cy="13" r="2.4"/>
                  <circle cx="13" cy="13" r="2" fill="var(--butter)"/>
                </g>
              </pattern>`;
    default:
      return "";
  }
}

// Returns a real <img> if the product has an "image" set, otherwise
// falls back to the cute drawn illustration. Use this everywhere instead
// of calling productIllustration() directly.
function productMedia(p, decorative) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" class="garment-photo" loading="lazy">`;
  }
  return productIllustration(p, decorative);
}

function productIllustration(p, decorative) {
  const overlay = patternOverlay(p.pattern, p.id);
  const uid = "pat" + p.id;
  const fillOverlay = p.pattern !== "plain" ? `<g fill="url(#${uid})">${categoryPath(p.category)}</g>` : "";
  return `
  <svg viewBox="0 0 200 220" class="garment-svg" role="img" aria-label="${p.name}">
    <defs>${overlay}</defs>
    <g fill="${p.color}" stroke="#5a4a52" stroke-width="2.5" stroke-linejoin="round">
      ${categoryPath(p.category)}
    </g>
    ${fillOverlay}
    ${decorative ? `<g class="doodle">${sparkleDoodle(p.id)}</g>` : ""}
  </svg>`;
}

function sparkleDoodle(seed) {
  const positions = [[30,30],[170,40],[25,180],[175,170]];
  const pos = positions[seed % positions.length];
  return `<path transform="translate(${pos[0]},${pos[1]}) scale(0.8)" fill="var(--butter)"
    d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z"/>`;
}