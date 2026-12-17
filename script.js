/* ==========================================================================
   ZariVastra — Complete E-Commerce Storefront Script
   Carousels, Search/Filter Catalog, Quick View, Wishlist Drawer, Persistent Bag,
   Promo Codes, 3-Step MY/SG Checkout, My Account & Order Tracking
   ========================================================================== */

const PRODUCTS = {
  sarees: [
    {
      id: 'saree-1',
      category: 'Sarees',
      title: 'Crimson Banarasi Silk Saree',
      price: 469,
      rating: 5,
      image: 'assets/images/saree-1.jpg',
      fabric: 'Pure Katan Silk with Antique Gold Zari Brocade',
      description:
        'Handwoven in Varanasi with rich floral jaal motifs and a traditional broad zari border. Includes an unstitched matching silk blouse piece.',
      sizes: ['Free Size (5.5m + Blouse)']
    },
    {
      id: 'saree-2',
      category: 'Sarees',
      title: 'Emerald Kanjivaram Zari Saree',
      price: 650,
      rating: 5,
      image: 'assets/images/saree-2.jpg',
      fabric: 'Pure Mulberry Kanjivaram Silk & Korvai Zari',
      description:
        'A regal emerald weave finished with classic temple borders and luminous gold zari pallu, crafted for weddings and milestone celebrations.',
      sizes: ['Free Size (5.5m + Blouse)']
    },
    {
      id: 'saree-3',
      category: 'Sarees',
      title: 'Blush Pastel Organza Saree',
      price: 279,
      rating: 5,
      image: 'assets/images/saree-3.jpg',
      fabric: 'Sheer Silk Organza with Pearl Scallop Edge',
      description:
        'Feather-light pastel blush organza adorned with delicate hand-embroidered botanicals and a scalloped pearl trim for daytime festivities.',
      sizes: ['Free Size (5.5m + Blouse)']
    },
    {
      id: 'saree-4',
      category: 'Sarees',
      title: 'Royal Indigo Chanderi Saree',
      price: 359,
      rating: 5,
      image: 'assets/images/saree-4.jpg',
      fabric: 'Handloom Chanderi Silk-Cotton with Zari Stripes',
      description:
        'Deep indigo Chanderi weave accented with fine silver-gold zari stripes and artisanal tassels along the pallu for effortless grace.',
      sizes: ['Free Size (5.5m + Blouse)']
    }
  ],
  dresses: [
    {
      id: 'dress-1',
      category: 'Indian Dresses',
      title: 'Marigold Gota Patti Anarkali',
      price: 395,
      rating: 5,
      image: 'assets/images/dress-1.jpg',
      fabric: 'Chanderi Silk with Gota Patti & Zari Embroidery',
      description:
        'Floor-length festive Anarkali in sunlit marigold yellow featuring intricate yoke embroidery, a voluminous flared hem, and sheer organza dupatta.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'dress-2',
      category: 'Indian Dresses',
      title: 'Ivory & Gold Festive Lehenga',
      price: 780,
      rating: 5,
      image: 'assets/images/dress-2.jpg',
      fabric: 'Raw Silk & Embroidered Net Dupatta',
      description:
        'Couture-inspired ivory lehenga choli embellished with champagne-gold zari and sequin handwork, paired with a gossamer embroidered dupatta.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'dress-3',
      category: 'Indian Dresses',
      title: 'Teal Banarasi Dupatta Suit',
      price: 335,
      rating: 5,
      image: 'assets/images/women-4.jpg',
      fabric: 'Silk-Blend Kurta Set with Woven Banarasi Dupatta',
      description:
        'A rich deep-teal festive suit elevated by a handloom Banarasi silk dupatta with gold zari motifs—tailored for sangeets and family dinners.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'dress-4',
      category: 'Indian Dresses',
      title: 'Sage Chanderi Festive Set',
      price: 305,
      rating: 5,
      image: 'assets/images/women-3.jpg',
      fabric: 'Lustrous Chanderi Silk with Subtle Metallic Threadwork',
      description:
        'Refined sage-green ethnic silhouette blending traditional Chanderi sheen with contemporary tailoring for intimate festive gatherings.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    }
  ],
  womens: [
    {
      id: 'women-1',
      category: "Women's Ethnic",
      title: 'Lucknowi Chikankari Kurta Set',
      price: 205,
      rating: 5,
      image: 'assets/images/women-1.jpg',
      fabric: '100% Breathable Cotton Mulmul with Hand Chikankari',
      description:
        'Timeless ivory kurta and matching wide palazzo pants featuring authentic hand-stitched Lucknowi Chikankari floral embroidery.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'women-2',
      category: "Women's Ethnic",
      title: 'Saffron Block-Print Cotton Kurti',
      price: 135,
      rating: 5,
      image: 'assets/images/women-2.jpg',
      fabric: 'Jaipur Hand-Block Printed Pure Cotton',
      description:
        'Warm saffron-terracotta everyday kurti printed by Jaipur artisans with subtle mirror-work detailing along the neckline.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'women-3',
      category: "Women's Ethnic",
      title: 'Sage Chanderi Co-ord Ensemble',
      price: 245,
      rating: 5,
      image: 'assets/images/women-3.jpg',
      fabric: 'Chanderi Silk-Cotton Blend with Cotton Lining',
      description:
        'Modern Indo-western tunic and straight trouser co-ord set in calming sage green, designed for all-day elegance from work to evening.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'women-4',
      category: "Women's Ethnic",
      title: 'Teal Silk-Blend Straight Suit',
      price: 275,
      rating: 5,
      image: 'assets/images/women-4.jpg',
      fabric: 'Soft Silk-Blend with Contrast Zari Dupatta',
      description:
        'Tailored straight-cut kurta suit in jewel-toned teal paired with slender trousers and an ornate woven dupatta.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    }
  ],
  nightwear: [
    {
      id: 'night-1',
      category: 'Night Dresses',
      title: 'Jaipur Cotton Floral Nighty',
      price: 69,
      rating: 5,
      image: 'assets/images/night-1.jpg',
      fabric: '100% Breathable Jaipur Printed Cotton with Side Pocket',
      description:
        'Full-length soft cotton maxi nightdress with delicate lace neckline, relaxed A-line drape, and a convenient hidden side pocket for restful comfort.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'night-2',
      category: 'Night Dresses',
      title: 'Blush Satin Lace Night Suit',
      price: 115,
      rating: 5,
      image: 'assets/images/night-2.jpg',
      fabric: 'Silky Blush Satin-Blend with Contrast Piping',
      description:
        'Luxuriously soft pastel blush button-down sleep shirt and elasticated pyjama set finished with gentle satin sheen and breathable comfort.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'night-3',
      category: 'Night Dresses',
      title: 'Indigo Mulmul Kaftan Nightdress',
      price: 85,
      rating: 5,
      image: 'assets/images/night-3.jpg',
      fabric: 'Feather-Light Pure Cotton Mulmul with Waist Tie',
      description:
        'Breezy indigo hand-printed kaftan nightdress tailored with an adjustable drawstring waist and airy kimono sleeves for warm nights.',
      sizes: ['Free Size', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'night-4',
      category: 'Night Dresses',
      title: 'Ivory Embroidered Maxi Nightgown',
      price: 95,
      rating: 5,
      image: 'assets/images/night-4.jpg',
      fabric: '100% Combed Cotton Voile with Soft Yoke Embroidery',
      description:
        'Gentle ivory maxi nightgown crafted in airy cotton voile with subtle tonal floral embroidery and a non-restrictive flowing silhouette.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    }
  ],
  housewear: [
    {
      id: 'house-1',
      category: 'General Housewear',
      title: 'Saffron Everyday Cotton House Kurti',
      price: 55,
      rating: 5,
      image: 'assets/images/house-1.jpg',
      fabric: '100% Pre-Washed Soft Cambric Cotton',
      description:
        'Effortless daily housewear kurti designed for all-day breathability, easy machine washability, and a comfortable relaxed fit around the home.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'house-2',
      category: 'General Housewear',
      title: 'Sage Cotton Lounge Co-ord Set',
      price: 99,
      rating: 5,
      image: 'assets/images/house-2.jpg',
      fabric: 'Soft Washed Cotton-Linen Blend with Elastic Waist',
      description:
        'Relaxed two-piece home lounge set pairing a breezy short tunic with wide-leg elasticated trousers—ideal for lounging, chores, or quick errands.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'house-3',
      category: 'General Housewear',
      title: 'Ivory Mulmul Daily Kurta Set',
      price: 89,
      rating: 5,
      image: 'assets/images/house-3.jpg',
      fabric: 'Pure Breathable Mulmul Cotton Kurta & Palazzo',
      description:
        'Skin-friendly daily housewear ensemble in cool ivory cotton mulmul that stays soft wash after wash.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'house-4',
      category: 'General Housewear',
      title: 'Teal Daily Comfort House Suit',
      price: 105,
      rating: 5,
      image: 'assets/images/house-4.jpg',
      fabric: 'Lightweight Cotton-Blend Straight Kurta & Pant Set',
      description:
        'Smart everyday home-wear suit in rich teal with breathable straight pants and a feather-light matching cotton dupatta.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    }
  ],
  jewellery: [
    {
      id: 'jewel-1',
      category: 'Indian Jewellery',
      title: 'Royal Kundan & Pearl Choker Set',
      price: 259,
      rating: 5,
      image: 'assets/images/jewel-1.jpg',
      fabric: '22K Gold-Plated Brass with Uncut Kundan & Freshwater Pearls',
      description:
        'Regal bridal choker set handcrafted with luminous Kundan stones and pearl clusters, complete with matching jhumka earrings and maang tikka.',
      sizes: ['Free Size (Adjustable Dori)']
    },
    {
      id: 'jewel-2',
      category: 'Indian Jewellery',
      title: 'Temple Gold Jhumka & Kada Set',
      price: 195,
      rating: 5,
      image: 'assets/images/jewel-2.jpg',
      fabric: 'Antique Matte Gold-Plated Copper Alloy',
      description:
        'Traditional South Indian Lakshmi temple jhumkas paired with intricately carved antique gold kada bangles—crafted to complement Kanjivaram silks.',
      sizes: ['2.4', '2.6', '2.8']
    },
    {
      id: 'jewel-3',
      category: 'Indian Jewellery',
      title: 'Jaipur Meenakari Chandbalis',
      price: 125,
      rating: 5,
      image: 'assets/images/jewel-3.jpg',
      fabric: 'Hand-Enameled Meenakari & Polki with Pearl Drops',
      description:
        'Crescent-shaped Jaipur chandbali earrings featuring delicate emerald-and-ruby enamel work and cascading pearl drops for festive evenings.',
      sizes: ['Free Size']
    },
    {
      id: 'jewel-4',
      category: 'Indian Jewellery',
      title: 'Oxidized Silver Afghani Set',
      price: 99,
      rating: 5,
      image: 'assets/images/jewel-4.jpg',
      fabric: 'Artisanal Oxidized German Silver with Ghungroo Bells',
      description:
        'Statement oxidized silver choker paired with stacked ghungroo bangles, perfect for styling with cotton kurtis, handloom sarees, and Indo-western looks.',
      sizes: ['Free Size']
    }
  ],
  vacation: [
    {
      id: 'vacation-1',
      category: 'Vacation Wear',
      title: 'Coral Bandhani Resort Kaftan',
      price: 165,
      rating: 5,
      image: 'assets/images/vacation-1.jpg',
      fabric: 'Hand-Dyed Jaipur Bandhani Silk-Cotton with Tassel Trim',
      description:
        'Breezy coral-peach and ivory Bandhani resort kaftan with relaxed kimono sleeves and playful tassel edging—effortless from beachside brunch to sunset.',
      sizes: ['Free Size', 'S/M', 'L/XL']
    },
    {
      id: 'vacation-2',
      category: 'Vacation Wear',
      title: 'Sunlit Block-Print Maxi Sundress',
      price: 149,
      rating: 5,
      image: 'assets/images/vacation-2.jpg',
      fabric: '100% Breathable Hand-Block Printed Cotton Voile',
      description:
        'Tiered marigold-yellow cotton maxi sundress stamped with artisanal Jaipur floral blocks and delicate mirror-work straps for warm tropical getaways.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'vacation-3',
      category: 'Vacation Wear',
      title: 'Seafoam Schiffli Resort Co-ord',
      price: 189,
      rating: 5,
      image: 'assets/images/vacation-3.jpg',
      fabric: 'Ivory & Seafoam Schiffli Embroidered Pure Cotton',
      description:
        'Airy two-piece vacation co-ord set pairing a scalloped Schiffli tunic with wide-leg culottes for cool comfort on island and heritage holidays.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'vacation-4',
      category: 'Vacation Wear',
      title: 'Tropical Chanderi Wrap Dress',
      price: 215,
      rating: 5,
      image: 'assets/images/vacation-4.jpg',
      fabric: 'Feather-Light Chanderi Silk-Cotton Blend',
      description:
        'Emerald and aqua botanical-print Chanderi wrap dress with flattering waist tie and softly flared sleeves—pack-light luxury for resort evenings.',
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    }
  ]
};

const ALL_PRODUCTS = [
  ...PRODUCTS.sarees,
  ...PRODUCTS.dresses,
  ...PRODUCTS.womens,
  ...PRODUCTS.nightwear,
  ...PRODUCTS.housewear,
  ...PRODUCTS.jewellery,
  ...PRODUCTS.vacation
];

const CURRENCY_KEY = 'zarivastra_currency';
const BAG_KEY = 'zarivastra_bag';
const WISHLIST_KEY = 'zarivastra_wishlist';
const PROMO_KEY = 'zarivastra_promo';
const ORDERS_KEY = 'zarivastra_orders';
const AUTH_USERS_KEY = 'zarivastra_users';
const AUTH_SESSION_KEY = 'zarivastra_session';
const AUTH_TOKEN_KEY = 'zarivastra_token';

const PROMO_RATES = {
  ZARI30: 0.30,
  WELCOME10: 0.10
};

const FREE_SHIPPING_MYR = 250;

const COUNTRY_REGIONS = {
  Malaysia: ['Kuala Lumpur', 'Selangor', 'Penang', 'Johor', 'Perak', 'Melaka', 'Sabah', 'Sarawak'],
  Singapore: ['Central Singapore', 'East Region', 'North Region', 'North-East Region', 'West Region']
};

function loadJson(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

const state = {
  currency: localStorage.getItem(CURRENCY_KEY) === 'SGD' ? 'SGD' : 'MYR',
  wishlist: new Set(loadJson(WISHLIST_KEY, [])),
  bag: loadJson(BAG_KEY, []),
  promoCode: localStorage.getItem(PROMO_KEY) || '',
  catalog: {
    query: '',
    category: 'All',
    sort: 'featured'
  },
  carousels: {
    sarees: 0,
    dresses: 0,
    womens: 0,
    nightwear: 0,
    housewear: 0,
    jewellery: 0,
    vacation: 0
  },
  checkout: {
    shipping: null,
    paymentMethod: 'FPX / PayNow'
  },
  activeQuickView: null,
  selectedSize: null
};

// Format MYR (RM) or SGD (S$) price cleanly
function formatPrice(amountMYR) {
  if (state.currency === 'SGD') {
    const sgd = Math.round(amountMYR * 0.30);
    return 'S$ ' + sgd.toLocaleString('en-SG');
  }
  return 'RM ' + amountMYR.toLocaleString('en-MY');
}

function setCurrency(nextCurrency) {
  state.currency = nextCurrency === 'SGD' ? 'SGD' : 'MYR';
  try {
    localStorage.setItem(CURRENCY_KEY, state.currency);
  } catch {
    // ignore
  }

  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.currency === state.currency);
  });

  renderCarousels();
  Object.keys(state.carousels).forEach(updateCarouselPosition);
  renderCatalog();
  renderBag();
  renderWishlist();

  if (state.activeQuickView && document.getElementById('quickViewBackdrop').classList.contains('open')) {
    document.getElementById('qvPrice').textContent = formatPrice(state.activeQuickView.price);
  }

  showToast(`Currency switched to ${state.currency === 'SGD' ? 'Singapore Dollar (S$)' : 'Malaysian Ringgit (RM)'}.`);
}

// Show toast notification
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// Render stars HTML
function renderStars(count) {
  let html = '';
  for (let i = 0; i < count; i++) {
    html += '<li><i class="fa-solid fa-star"></i></li>';
  }
  return html;
}

function renderProductCard(item) {
  const isWished = state.wishlist.has(item.id);
  return `
    <article class="product-item" data-id="${item.id}">
      <div class="thumb">
        <div class="hover-content">
          <ul>
            <li>
              <button type="button" class="action-view" data-id="${item.id}" aria-label="Quick view ${item.title}" title="Quick View">
                <i class="fa-solid fa-eye"></i>
              </button>
            </li>
            <li>
              <button type="button" class="action-wish ${isWished ? 'wishlisted' : ''}" data-id="${item.id}" aria-label="Wishlist ${item.title}" title="Wishlist">
                <i class="fa-solid fa-star"></i>
              </button>
            </li>
            <li>
              <button type="button" class="action-cart" data-id="${item.id}" aria-label="Add ${item.title} to bag" title="Add to Bag">
                <i class="fa-solid fa-shopping-cart"></i>
              </button>
            </li>
          </ul>
        </div>
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="down-content">
        <h4>${item.title}</h4>
        <span class="price">${formatPrice(item.price)}</span>
        <ul class="stars" aria-label="${item.rating} out of 5 stars">
          ${renderStars(item.rating)}
        </ul>
      </div>
    </article>
  `;
}

// Render product cards into each carousel track
function renderCarousels() {
  Object.keys(PRODUCTS).forEach((key) => {
    const track = document.getElementById(`track-${key}`);
    if (!track) return;
    track.innerHTML = PRODUCTS[key].map(renderProductCard).join('');
  });
}

// Render Shop All / Filterable Catalog Grid
function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const countEl = document.getElementById('catalogCount');
  if (!grid || !countEl) return;

  const q = state.catalog.query.trim().toLowerCase();
  let items = ALL_PRODUCTS.filter((item) => {
    const catOk = state.catalog.category === 'All' || item.category === state.catalog.category;
    const qOk =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.fabric.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return catOk && qOk;
  });

  if (state.catalog.sort === 'price-asc') {
    items = [...items].sort((a, b) => a.price - b.price);
  } else if (state.catalog.sort === 'price-desc') {
    items = [...items].sort((a, b) => b.price - a.price);
  } else if (state.catalog.sort === 'name-asc') {
    items = [...items].sort((a, b) => a.title.localeCompare(b.title));
  }

  countEl.textContent = `Showing ${items.length} item${items.length === 1 ? '' : 's'}`;

  if (items.length === 0) {
    grid.innerHTML = `<div class="catalog-empty">No matching pieces found for "${state.catalog.query}". Try clearing your search or selecting another category.</div>`;
    return;
  }

  grid.innerHTML = items.map(renderProductCard).join('');
}

function initCatalogFilters() {
  const searchInput = document.getElementById('catalogSearch');
  const sortSelect = document.getElementById('catalogSort');
  const pillsWrap = document.getElementById('catalogPills');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.catalog.query = e.target.value;
      renderCatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.catalog.sort = e.target.value;
      renderCatalog();
    });
  }

  if (pillsWrap) {
    pillsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      pillsWrap.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.catalog.category = btn.dataset.category;
      renderCatalog();
    });
  }

  renderCatalog();
}

// Carousel Navigation
function getVisibleCount() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 992) return 2;
  return 3;
}

function updateCarouselPosition(key) {
  const track = document.getElementById(`track-${key}`);
  if (!track || !track.children.length) return;

  const visible = getVisibleCount();
  const total = PRODUCTS[key].length;
  const maxIndex = Math.max(0, total - visible);

  if (state.carousels[key] > maxIndex) state.carousels[key] = 0;
  if (state.carousels[key] < 0) state.carousels[key] = maxIndex;

  const cardWidth = track.children[0].getBoundingClientRect().width;
  const gap = 30;
  const offset = state.carousels[key] * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;
}

function initCarousels() {
  document.querySelectorAll('.carousel-wrapper').forEach((wrapper) => {
    const key = wrapper.dataset.carousel;
    const prevBtn = wrapper.querySelector('.carousel-prev');
    const nextBtn = wrapper.querySelector('.carousel-next');

    prevBtn.addEventListener('click', () => {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, PRODUCTS[key].length - visible);
      state.carousels[key] = state.carousels[key] <= 0 ? maxIndex : state.carousels[key] - 1;
      updateCarouselPosition(key);
    });

    nextBtn.addEventListener('click', () => {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, PRODUCTS[key].length - visible);
      state.carousels[key] = state.carousels[key] >= maxIndex ? 0 : state.carousels[key] + 1;
      updateCarouselPosition(key);
    });
  });

  window.addEventListener('resize', () => {
    Object.keys(state.carousels).forEach(updateCarouselPosition);
  });
}

// Quick View Modal
function openQuickView(productId) {
  const product = ALL_PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.activeQuickView = product;
  state.selectedSize = product.sizes[0];

  document.getElementById('qvImage').src = product.image;
  document.getElementById('qvImage').alt = product.title;
  document.getElementById('qvCategory').textContent = product.category;
  document.getElementById('qvTitle').textContent = product.title;
  document.getElementById('qvPrice').textContent = formatPrice(product.price);
  document.getElementById('qvStars').innerHTML =
    '<i class="fa-solid fa-star"></i>'.repeat(product.rating);
  document.getElementById('qvDesc').textContent = product.description;
  document.getElementById('qvFabric').textContent = product.fabric;

  const sizesWrap = document.getElementById('qvSizes');
  sizesWrap.innerHTML = product.sizes
    .map(
      (size, idx) =>
        `<button type="button" class="size-btn ${idx === 0 ? 'active' : ''}" data-size="${size}">${size}</button>`
    )
    .join('');

  sizesWrap.querySelectorAll('.size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sizesWrap.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedSize = btn.dataset.size;
    });
  });

  const backdrop = document.getElementById('quickViewBackdrop');
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
}

function closeQuickView() {
  const backdrop = document.getElementById('quickViewBackdrop');
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
}

// Bag Calculations & Persistence
function getBagTotals() {
  const subtotalMYR = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const rate = PROMO_RATES[state.promoCode] || 0;
  const discountMYR = Math.round(subtotalMYR * rate);
  const afterDiscount = Math.max(0, subtotalMYR - discountMYR);
  const shippingMYR = afterDiscount === 0 ? 0 : afterDiscount >= FREE_SHIPPING_MYR ? 0 : 12;
  const totalMYR = afterDiscount + shippingMYR;
  return { subtotalMYR, discountMYR, shippingMYR, totalMYR };
}

function addToBag(productId, chosenSize = null) {
  const product = ALL_PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const size = chosenSize || product.sizes[0];
  const existing = state.bag.find((item) => item.id === product.id && item.size === size);

  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      size,
      qty: 1
    });
  }

  saveJson(BAG_KEY, state.bag);
  renderBag();
  showToast(`Added "${product.title}" to your shopping bag.`);
}

function renderBag() {
  const countEl = document.getElementById('bagCount');
  const container = document.getElementById('bagItemsContainer');
  const subtotalEl = document.getElementById('bagSubtotal');
  const discountRow = document.getElementById('bagDiscountRow');
  const discountEl = document.getElementById('bagDiscount');
  const shippingEl = document.getElementById('bagShipping');
  const totalEl = document.getElementById('bagTotal');
  const progressEl = document.getElementById('shippingProgress');
  const promoAppliedEl = document.getElementById('promoApplied');
  const promoLabelEl = document.getElementById('promoLabel');
  const promoFormEl = document.getElementById('promoForm');

  const totalItems = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const { subtotalMYR, discountMYR, shippingMYR, totalMYR } = getBagTotals();

  countEl.textContent = totalItems;
  subtotalEl.textContent = formatPrice(subtotalMYR);
  shippingEl.textContent = shippingMYR === 0 ? 'Free' : formatPrice(shippingMYR);
  totalEl.textContent = formatPrice(totalMYR);

  if (discountMYR > 0) {
    discountRow.hidden = false;
    discountEl.textContent = `-${formatPrice(discountMYR)}`;
  } else {
    discountRow.hidden = true;
  }

  if (state.promoCode && PROMO_RATES[state.promoCode]) {
    promoAppliedEl.hidden = false;
    promoFormEl.hidden = true;
    promoLabelEl.textContent = `Promo ${state.promoCode} (${Math.round(PROMO_RATES[state.promoCode] * 100)}% off) applied`;
  } else {
    promoAppliedEl.hidden = true;
    promoFormEl.hidden = false;
  }

  // Free Shipping Progress Bar
  const netMYR = Math.max(0, subtotalMYR - discountMYR);
  const pct = Math.min(100, Math.round((netMYR / FREE_SHIPPING_MYR) * 100));
  if (netMYR >= FREE_SHIPPING_MYR) {
    progressEl.innerHTML = `You've unlocked <strong>Free Malaysia &amp; Singapore Shipping!</strong><div class="shipping-bar-track"><div class="shipping-bar-fill" style="width:100%"></div></div>`;
  } else {
    const remaining = FREE_SHIPPING_MYR - netMYR;
    progressEl.innerHTML = `Add <strong>${formatPrice(remaining)}</strong> more for Free MY &amp; SG Shipping<div class="shipping-bar-track"><div class="shipping-bar-fill" style="width:${pct}%"></div></div>`;
  }

  if (state.bag.length === 0) {
    container.innerHTML = `<p class="drawer-empty">Your shopping bag is currently empty. Explore our sarees, dresses, and jewellery to begin.</p>`;
    return;
  }

  container.innerHTML = state.bag
    .map(
      (item, index) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="bag-item-info">
          <h4>${item.title}</h4>
          <div class="bag-item-meta">${item.size} &bull; ${formatPrice(item.price)}</div>
          <div class="bag-item-controls">
            <div class="qty-box">
              <button type="button" class="qty-dec" data-index="${index}" aria-label="Decrease quantity">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-inc" data-index="${index}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-index="${index}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  container.querySelectorAll('.qty-dec').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      if (state.bag[idx].qty > 1) {
        state.bag[idx].qty -= 1;
      } else {
        state.bag.splice(idx, 1);
      }
      saveJson(BAG_KEY, state.bag);
      renderBag();
    });
  });

  container.querySelectorAll('.qty-inc').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      state.bag[idx].qty += 1;
      saveJson(BAG_KEY, state.bag);
      renderBag();
    });
  });

  container.querySelectorAll('.remove-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      state.bag.splice(idx, 1);
      saveJson(BAG_KEY, state.bag);
      renderBag();
    });
  });
}

// Wishlist Drawer
function renderWishlist() {
  const countEl = document.getElementById('wishlistCount');
  const container = document.getElementById('wishlistItemsContainer');
  if (!countEl || !container) return;

  countEl.textContent = state.wishlist.size;

  if (state.wishlist.size === 0) {
    container.innerHTML = `<p class="drawer-empty">Your wishlist is empty. Click the star icon on any product to save your favourites.</p>`;
    return;
  }

  const savedProducts = ALL_PRODUCTS.filter((p) => state.wishlist.has(p.id));
  container.innerHTML = savedProducts
    .map(
      (item) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="bag-item-info">
          <h4>${item.title}</h4>
          <div class="bag-item-meta">${item.category} &bull; ${formatPrice(item.price)}</div>
          <div class="bag-item-controls">
            <button type="button" class="remove-item-btn wl-move-bag" data-id="${item.id}">Move to Bag</button>
            <button type="button" class="remove-item-btn wl-remove" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  container.querySelectorAll('.wl-move-bag').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      addToBag(id);
      state.wishlist.delete(id);
      saveJson(WISHLIST_KEY, [...state.wishlist]);
      renderWishlist();
      renderCarousels();
      renderCatalog();
    });
  });

  container.querySelectorAll('.wl-remove').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.wishlist.delete(btn.dataset.id);
      saveJson(WISHLIST_KEY, [...state.wishlist]);
      renderWishlist();
      renderCarousels();
      renderCatalog();
    });
  });
}

function openBagDrawer() {
  closeWishlistDrawer();
  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById('bagDrawer').classList.add('open');
}

function closeBagDrawer() {
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.getElementById('bagDrawer').classList.remove('open');
}

function openWishlistDrawer() {
  closeBagDrawer();
  renderWishlist();
  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById('wishlistDrawer').classList.add('open');
}

function closeWishlistDrawer() {
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.getElementById('wishlistDrawer').classList.remove('open');
}

// 3-Step Checkout Modal
function populateCountryRegions(country) {
  const stateSelect = document.getElementById('coState');
  const regions = COUNTRY_REGIONS[country] || COUNTRY_REGIONS.Malaysia;
  stateSelect.innerHTML = regions.map((r) => `<option value="${r}">${r}</option>`).join('');
}

function showCheckoutStep(stepNumber) {
  const panes = {
    1: document.getElementById('checkoutStep1'),
    2: document.getElementById('checkoutStep2'),
    3: document.getElementById('checkoutStep3'),
    success: document.getElementById('checkoutSuccessPane')
  };
  Object.values(panes).forEach((p) => (p.hidden = true));
  panes[stepNumber].hidden = false;

  document.querySelectorAll('#checkoutStepsBar .c-step').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.step) === Number(stepNumber));
  });
}

function openCheckoutModal() {
  if (state.bag.length === 0) {
    showToast('Add a saree, dress, or jewellery piece before checking out.');
    return;
  }

  closeBagDrawer();
  const user = getSessionUser();
  if (user) {
    document.getElementById('coName').value = user.name || '';
    document.getElementById('coEmail').value = user.email || '';
    if (user.phone) document.getElementById('coPhone').value = user.phone;
  }

  populateCountryRegions(document.getElementById('coCountry').value);
  showCheckoutStep(1);

  const el = document.getElementById('checkoutBackdrop');
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
}

function closeCheckoutModal() {
  const el = document.getElementById('checkoutBackdrop');
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
}

function computeOrderSummaryForReview() {
  const { subtotalMYR, discountMYR } = getBagTotals();
  const afterDiscount = Math.max(0, subtotalMYR - discountMYR);
  const s = state.checkout.shipping;
  let shippingMYR = 0;
  if (s.deliveryMethod === 'express') {
    shippingMYR = s.country === 'Singapore' ? 35 : 22;
  } else if (s.deliveryMethod === 'standard' && afterDiscount < FREE_SHIPPING_MYR) {
    shippingMYR = s.country === 'Singapore' ? 25 : 12;
  }
  const totalMYR = afterDiscount + shippingMYR;
  return { subtotalMYR, discountMYR, shippingMYR, totalMYR };
}

function initCheckoutModal() {
  const countrySelect = document.getElementById('coCountry');
  countrySelect.addEventListener('change', (e) => {
    populateCountryRegions(e.target.value);
  });

  // Step 1 -> Step 2
  document.getElementById('checkoutStep1').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('coName').value.trim();
    const email = document.getElementById('coEmail').value.trim();
    const phone = document.getElementById('coPhone').value.trim();
    const country = document.getElementById('coCountry').value;
    const region = document.getElementById('coState').value;
    const postalCode = document.getElementById('coPostal').value.trim();
    const city = document.getElementById('coCity').value.trim();
    const deliveryMethod = document.getElementById('coDelivery').value;
    const address = document.getElementById('coAddress').value.trim();
    const err = document.getElementById('coError1');

    if (!name || !email.includes('@') || !phone || !postalCode || !city || !address) {
      err.textContent = 'Please complete all shipping fields before continuing.';
      return;
    }

    err.textContent = '';
    state.checkout.shipping = {
      name,
      email,
      phone,
      country,
      state: region,
      postalCode,
      city,
      deliveryMethod,
      address
    };
    showCheckoutStep(2);
  });

  // Payment radio toggling
  const payWrap = document.getElementById('paymentMethods');
  const cardBox = document.getElementById('cardDetailsBox');
  payWrap.addEventListener('change', (e) => {
    if (e.target.name !== 'paymentMethod') return;
    state.checkout.paymentMethod = e.target.value;
    payWrap.querySelectorAll('.pay-option').forEach((opt) => opt.classList.remove('active'));
    e.target.closest('.pay-option').classList.add('active');
    cardBox.hidden = e.target.value !== 'Credit / Debit Card';
  });

  document.getElementById('backToStep1').addEventListener('click', () => showCheckoutStep(1));
  document.getElementById('backToStep2').addEventListener('click', () => showCheckoutStep(2));

  // Step 2 -> Step 3
  document.getElementById('checkoutStep2').addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('coError2');
    if (state.checkout.paymentMethod === 'Credit / Debit Card') {
      const num = document.getElementById('coCardNum').value.replace(/\s+/g, '');
      const exp = document.getElementById('coCardExp').value.trim();
      const cvv = document.getElementById('coCardCvv').value.trim();
      if (num.length < 12 || !exp || cvv.length < 3) {
        err.textContent = 'Please enter valid card details.';
        return;
      }
    }
    err.textContent = '';

    const s = state.checkout.shipping;
    const { subtotalMYR, discountMYR, shippingMYR, totalMYR } = computeOrderSummaryForReview();
    const itemsHtml = state.bag
      .map(
        (item) => `
        <div class="review-item-line">
          <span>${item.title} (${item.size}) &times; ${item.qty}</span>
          <strong>${formatPrice(item.price * item.qty)}</strong>
        </div>`
      )
      .join('');

    document.getElementById('checkoutReviewBox').innerHTML = `
      <h4>Delivery To</h4>
      <p style="margin-bottom:12px;">
        <strong>${s.name}</strong> &bull; ${s.phone}<br />
        ${s.address}, ${s.postalCode} ${s.city}, ${s.state}, ${s.country}<br />
        <em>Payment: ${state.checkout.paymentMethod}</em>
      </p>
      <h4>Order Items</h4>
      ${itemsHtml}
      <div class="review-item-line"><span>Subtotal</span><span>${formatPrice(subtotalMYR)}</span></div>
      ${discountMYR > 0 ? `<div class="review-item-line"><span>Promo (${state.promoCode})</span><span>-${formatPrice(discountMYR)}</span></div>` : ''}
      <div class="review-item-line"><span>Shipping</span><span>${shippingMYR === 0 ? 'Free' : formatPrice(shippingMYR)}</span></div>
      <div class="review-item-line" style="border-bottom:none;font-size:15px;"><strong>Grand Total</strong><strong>${formatPrice(totalMYR)}</strong></div>
    `;

    showCheckoutStep(3);
  });

  // Place Order -> Backend API + localStorage fallback
  document.getElementById('placeOrderBtn').addEventListener('click', async () => {
    const err = document.getElementById('coError3');
    const btn = document.getElementById('placeOrderBtn');
    btn.disabled = true;
    btn.textContent = 'Placing Order...';
    err.textContent = '';

    const payload = {
      items: state.bag.map((i) => ({ id: i.id, size: i.size, qty: i.qty })),
      promoCode: state.promoCode || '',
      currency: state.currency,
      shipping: state.checkout.shipping,
      paymentMethod: state.checkout.paymentMethod
    };

    let createdOrder = null;
    try {
      const resp = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        const data = await resp.json();
        createdOrder = data.order;
      }
    } catch {
      // Fallback to localStorage if static host
    }

    if (!createdOrder) {
      const totals = computeOrderSummaryForReview();
      const localOrders = loadJson(ORDERS_KEY, []);
      createdOrder = {
        orderId: `ZV-2026-${1001 + localOrders.length}`,
        status: 'Confirmed & Preparing',
        createdAt: new Date().toISOString(),
        currency: state.currency,
        promoCode: state.promoCode || null,
        subtotalMYR: totals.subtotalMYR,
        discountMYR: totals.discountMYR,
        shippingMYR: totals.shippingMYR,
        totalMYR: totals.totalMYR,
        items: state.bag.map((i) => ({ ...i, priceMYR: i.price })),
        customer: {
          name: state.checkout.shipping.name,
          email: state.checkout.shipping.email,
          phone: state.checkout.shipping.phone
        },
        shipping: state.checkout.shipping,
        paymentMethod: state.checkout.paymentMethod
      };
    }

    // Cache locally for instant account & tracker lookup
    const cachedOrders = loadJson(ORDERS_KEY, []);
    if (!cachedOrders.some((o) => o.orderId === createdOrder.orderId)) {
      cachedOrders.unshift(createdOrder);
      saveJson(ORDERS_KEY, cachedOrders);
    }

    state.bag = [];
    saveJson(BAG_KEY, []);
    renderBag();

    btn.disabled = false;
    btn.textContent = 'Place Order';

    document.getElementById('orderSuccessBox').innerHTML = `
      <i class="fa-solid fa-circle-check"></i>
      <h3>Thank You, ${createdOrder.customer.name.split(' ')[0]}!</h3>
      <p>Your ZariVastra order has been confirmed.</p>
      <div class="order-id-pill">${createdOrder.orderId}</div>
      <p style="margin-bottom:18px; color:var(--ink-muted);">
        Total Paid: <strong>${formatPrice(createdOrder.totalMYR)}</strong> &bull; Delivering to ${createdOrder.shipping.city}, ${createdOrder.shipping.country}
      </p>
      <button type="button" class="qv-add-btn" id="trackNewOrderBtn" data-order-id="${createdOrder.orderId}">Track This Order</button>
    `;

    document.getElementById('trackNewOrderBtn').addEventListener('click', (ev) => {
      const oid = ev.target.dataset.orderId;
      closeCheckoutModal();
      openTrackOrderModal(oid);
    });

    showCheckoutStep('success');
    showToast(`Order ${createdOrder.orderId} confirmed!`);
  });

  document.getElementById('closeCheckout').addEventListener('click', closeCheckoutModal);
  document.getElementById('checkoutBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'checkoutBackdrop') closeCheckoutModal();
  });
}

// My Account & Order History Modal
async function openAccountModal() {
  const user = getSessionUser();
  if (!user) return openSignInModal();

  document.getElementById('accountProfileMeta').textContent = `${user.name} • ${user.email}`;
  const listEl = document.getElementById('accountOrdersList');
  listEl.innerHTML = '<p class="drawer-empty" style="padding:20px;">Loading orders...</p>';

  const el = document.getElementById('accountBackdrop');
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');

  let orders = loadJson(ORDERS_KEY, []).filter(
    (o) => o.customer && o.customer.email.toLowerCase() === user.email.toLowerCase()
  );

  try {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const resp = await fetch(`/api/orders?email=${encodeURIComponent(user.email)}`, { headers });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.orders) && data.orders.length > 0) {
        orders = data.orders;
      }
    }
  } catch {
    // use cached local orders
  }

  if (orders.length === 0) {
    listEl.innerHTML = `<p class="drawer-empty" style="padding:24px;">You haven't placed any orders yet.</p>`;
    return;
  }

  listEl.innerHTML = orders
    .map(
      (o) => `
      <div class="order-card">
        <div class="order-card-top">
          <strong>${o.orderId}</strong>
          <span class="order-status-badge">${o.status}</span>
        </div>
        <div style="font-size:12.5px;color:var(--ink-muted);margin-bottom:6px;">
          ${new Date(o.createdAt).toLocaleDateString()} &bull; ${o.shipping.city}, ${o.shipping.country} &bull; ${o.paymentMethod}
        </div>
        <div style="font-size:13px;">
          ${o.items.map((i) => `${i.title} &times; ${i.qty}`).join(', ')}
        </div>
        <div style="margin-top:8px;font-weight:700;font-size:14px;">
          Total: ${formatPrice(o.totalMYR)}
        </div>
      </div>`
    )
    .join('');
}

function closeAccountModal() {
  const el = document.getElementById('accountBackdrop');
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
}

// Track Order Modal
async function lookupOrder(orderId) {
  const resultEl = document.getElementById('trackOrderResult');
  const cleanId = orderId.trim().toUpperCase();
  if (!cleanId) return;

  resultEl.innerHTML = '<p style="color:var(--ink-muted);">Checking order status...</p>';
  let order = null;

  try {
    const resp = await fetch(`/api/orders/track/${encodeURIComponent(cleanId)}`);
    if (resp.ok) {
      const data = await resp.json();
      order = data.order;
    }
  } catch {
    // fallback below
  }

  if (!order) {
    const localOrders = loadJson(ORDERS_KEY, []);
    order = localOrders.find((o) => o.orderId.toUpperCase() === cleanId) || null;
  }

  if (!order) {
    resultEl.innerHTML = `<p class="auth-error">No order found for ID <strong>${cleanId}</strong>. Please double-check your confirmation code.</p>`;
    return;
  }

  resultEl.innerHTML = `
    <div class="order-card">
      <div class="order-card-top">
        <strong>${order.orderId}</strong>
        <span class="order-status-badge">${order.status}</span>
      </div>
      <p style="font-size:12.5px;color:var(--ink-muted);">
        Destination: ${order.shipping.city}, ${order.shipping.country} &bull; Total: ${formatPrice(order.totalMYR)}
      </p>
      <div class="track-timeline">
        <div class="track-step"><strong>Order Placed</strong><span>Confirmed via ${order.paymentMethod}</span></div>
        <div class="track-step"><strong>Quality Check &amp; Boutique Packing</strong><span>In progress at ZariVastra Atelier</span></div>
        <div class="track-step"><strong>Courier Dispatch</strong><span>Pending handover (MY &amp; SG Express)</span></div>
      </div>
    </div>
  `;
}

function openTrackOrderModal(prefillId = '') {
  const el = document.getElementById('trackOrderBackdrop');
  const input = document.getElementById('trackOrderInput');
  document.getElementById('trackOrderResult').innerHTML = '';
  if (prefillId) {
    input.value = prefillId;
    lookupOrder(prefillId);
  }
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
}

function closeTrackOrderModal() {
  const el = document.getElementById('trackOrderBackdrop');
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
}

// Sticky Header & Active Scroll Spy
function initHeaderBehavior() {
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav > li > a[href^="#"]');
  const sections = ['top', 'sarees', 'dresses', 'womens', 'nightwear', 'housewear', 'jewellery', 'vacation', 'catalog', 'explore']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    if (window.scrollY > 90) {
      header.classList.add('background-header');
    } else {
      header.classList.remove('background-header');
    }

    const scrollPos = window.scrollY + 140;
    let currentId = 'top';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    const groupMap = {
      top: '#top',
      sarees: '#sarees',
      dresses: '#sarees',
      womens: '#sarees',
      nightwear: '#nightwear',
      housewear: '#nightwear',
      jewellery: '#jewellery',
      vacation: '#vacation',
      catalog: '#explore',
      explore: '#explore'
    };
    const activeHref = groupMap[currentId] || '#top';

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === activeHref);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuTrigger = document.getElementById('menuTrigger');
  const mainNav = document.getElementById('mainNav');

  menuTrigger.addEventListener('click', () => {
    menuTrigger.classList.toggle('active');
    mainNav.classList.toggle('mobile-open');
  });

  document.querySelectorAll('.nav > li.submenu > a').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        trigger.parentElement.classList.toggle('open');
      }
    });
  });

  mainNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      menuTrigger.classList.remove('active');
      mainNav.classList.remove('mobile-open');
    });
  });
}

// Global Click Delegation for Product Actions
function initProductActions() {
  document.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('.action-view');
    if (viewBtn) {
      openQuickView(viewBtn.dataset.id);
      return;
    }

    const wishBtn = e.target.closest('.action-wish');
    if (wishBtn) {
      const id = wishBtn.dataset.id;
      const product = ALL_PRODUCTS.find((p) => p.id === id);
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        showToast(`Removed "${product.title}" from wishlist.`);
      } else {
        state.wishlist.add(id);
        showToast(`Saved "${product.title}" to wishlist.`);
      }
      saveJson(WISHLIST_KEY, [...state.wishlist]);
      renderWishlist();
      renderCarousels();
      renderCatalog();
      return;
    }

    const cartBtn = e.target.closest('.action-cart');
    if (cartBtn) {
      addToBag(cartBtn.dataset.id);
    }
  });
}

// Newsletter Form
function initNewsletter() {
  const form = document.getElementById('subscribeForm');
  const feedback = document.getElementById('subscribeFeedback');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('subName').value.trim();
    const email = document.getElementById('subEmail').value.trim();

    if (!name || !email || !email.includes('@')) {
      feedback.textContent = 'Please enter your name and a valid email address.';
      return;
    }

    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
      });
    } catch {
      // ignore on static host
    }

    feedback.textContent = `Welcome, ${name}! Use code ZARI30 at checkout for 30% off your first order.`;
    showToast('Subscribed! Code ZARI30 unlocked for 30% off.');
    form.reset();
  });
}

// Authentication Modals (API + localStorage fallback)
function getSessionUser() {
  return loadJson(AUTH_SESSION_KEY, null);
}

function setSessionUser(user, token = null) {
  if (user) {
    saveJson(AUTH_SESSION_KEY, user);
    if (token) localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
}

function updateAuthUI() {
  const user = getSessionUser();
  const actionsEl = document.getElementById('authActions');
  const userEl = document.getElementById('authUser');
  const greetingEl = document.getElementById('authGreeting');

  if (!actionsEl || !userEl) return;

  if (user) {
    const firstName = (user.name || 'Guest').split(' ')[0];
    greetingEl.textContent = `Hi, ${firstName}`;
    actionsEl.hidden = true;
    userEl.hidden = false;
  } else {
    actionsEl.hidden = false;
    userEl.hidden = true;
  }
}

function openSignInModal() {
  closeSignUpModal();
  const el = document.getElementById('signInBackdrop');
  document.getElementById('signInError').textContent = '';
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
}

function closeSignInModal() {
  const el = document.getElementById('signInBackdrop');
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
}

function openSignUpModal() {
  closeSignInModal();
  const el = document.getElementById('signUpBackdrop');
  document.getElementById('signUpError').textContent = '';
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
}

function closeSignUpModal() {
  const el = document.getElementById('signUpBackdrop');
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
}

function initAuthModals() {
  updateAuthUI();

  document.getElementById('openSignInBtn').addEventListener('click', openSignInModal);
  document.getElementById('openSignUpBtn').addEventListener('click', openSignUpModal);
  document.getElementById('openAccountBtn').addEventListener('click', openAccountModal);

  document.querySelectorAll('.js-open-signin').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openSignInModal();
    })
  );
  document.querySelectorAll('.js-open-signup').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openSignUpModal();
    })
  );

  document.getElementById('closeSignIn').addEventListener('click', closeSignInModal);
  document.getElementById('closeSignUp').addEventListener('click', closeSignUpModal);
  document.getElementById('signInBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'signInBackdrop') closeSignInModal();
  });
  document.getElementById('signUpBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'signUpBackdrop') closeSignUpModal();
  });

  document.getElementById('switchToSignUp').addEventListener('click', openSignUpModal);
  document.getElementById('switchToSignIn').addEventListener('click', openSignInModal);

  document.querySelectorAll('.toggle-password').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      const icon = btn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
      }
    });
  });

  document.getElementById('forgotPasswordBtn').addEventListener('click', () => {
    const email = document.getElementById('signInEmail').value.trim();
    if (!email || !email.includes('@')) {
      document.getElementById('signInError').textContent =
        'Enter your email address above to receive a password reset link.';
      return;
    }
    document.getElementById('signInError').textContent = '';
    showToast(`Password reset instructions sent to ${email}.`);
  });

  // Sign Up Form submit
  document.getElementById('signUpForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('signUpName').value.trim();
    const email = document.getElementById('signUpEmail').value.trim().toLowerCase();
    const phone = document.getElementById('signUpPhone').value.trim();
    const password = document.getElementById('signUpPassword').value;
    const confirm = document.getElementById('signUpConfirm').value;
    const errorEl = document.getElementById('signUpError');

    if (!name) return (errorEl.textContent = 'Please enter your full name.');
    if (!email || !email.includes('@')) return (errorEl.textContent = 'Please enter a valid email address.');
    if (password.length < 6) return (errorEl.textContent = 'Password must be at least 6 characters.');
    if (password !== confirm) return (errorEl.textContent = 'Passwords do not match.');

    let userObj = null;
    let token = null;
    try {
      const resp = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password })
      });
      const data = await resp.json();
      if (!resp.ok) {
        errorEl.textContent = data.error || 'Could not create account.';
        return;
      }
      userObj = data.user;
      token = data.token;
    } catch {
      const users = loadJson(AUTH_USERS_KEY, []);
      if (users.some((u) => u.email === email)) {
        errorEl.textContent = 'An account with this email already exists. Please sign in.';
        return;
      }
      userObj = { name, email, phone };
      users.push({ ...userObj, password });
      saveJson(AUTH_USERS_KEY, users);
    }

    setSessionUser(userObj, token);
    updateAuthUI();
    errorEl.textContent = '';
    e.target.reset();
    closeSignUpModal();
    showToast(`Welcome to ZariVastra, ${name.split(' ')[0]}! Account created.`);
  });

  // Sign In Form submit
  document.getElementById('signInForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('signInEmail').value.trim().toLowerCase();
    const password = document.getElementById('signInPassword').value;
    const errorEl = document.getElementById('signInError');

    if (!email || !email.includes('@')) return (errorEl.textContent = 'Please enter a valid email address.');
    if (!password) return (errorEl.textContent = 'Please enter your password.');

    let userObj = null;
    let token = null;
    try {
      const resp = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await resp.json();
      if (!resp.ok) {
        errorEl.textContent = data.error || 'Invalid email or password.';
        return;
      }
      userObj = data.user;
      token = data.token;
    } catch {
      const users = loadJson(AUTH_USERS_KEY, []);
      const match = users.find((u) => u.email === email && u.password === password);
      if (!match) {
        errorEl.textContent = 'Invalid email or password.';
        return;
      }
      userObj = { name: match.name, email: match.email, phone: match.phone };
    }

    setSessionUser(userObj, token);
    updateAuthUI();
    errorEl.textContent = '';
    e.target.reset();
    closeSignInModal();
    showToast(`Signed in as ${userObj.name.split(' ')[0]}. Welcome back!`);
  });

  // Sign Out
  document.getElementById('signOutBtn').addEventListener('click', () => {
    setSessionUser(null);
    updateAuthUI();
    showToast('You have signed out of ZariVastra.');
  });
}

// Initialize everything on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  renderCarousels();
  initCarousels();
  initCatalogFilters();
  initHeaderBehavior();
  initProductActions();
  initNewsletter();
  initAuthModals();
  initCheckoutModal();
  renderBag();
  renderWishlist();

  // Currency Switcher (MYR / SGD)
  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.currency === state.currency);
    btn.addEventListener('click', () => setCurrency(btn.dataset.currency));
  });

  // Quick View controls
  document.getElementById('closeQuickView').addEventListener('click', closeQuickView);
  document.getElementById('quickViewBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'quickViewBackdrop') closeQuickView();
  });
  document.getElementById('qvAddToBag').addEventListener('click', () => {
    if (state.activeQuickView) {
      addToBag(state.activeQuickView.id, state.selectedSize);
      closeQuickView();
      openBagDrawer();
    }
  });

  // Bag & Wishlist Drawers
  document.getElementById('openBagBtn').addEventListener('click', openBagDrawer);
  document.getElementById('closeBagBtn').addEventListener('click', closeBagDrawer);
  document.getElementById('openWishlistBtn').addEventListener('click', openWishlistDrawer);
  document.getElementById('closeWishlistBtn').addEventListener('click', closeWishlistDrawer);
  document.getElementById('drawerBackdrop').addEventListener('click', () => {
    closeBagDrawer();
    closeWishlistDrawer();
  });
  document.getElementById('checkoutBtn').addEventListener('click', openCheckoutModal);

  // Promo Code Controls
  document.getElementById('promoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (!PROMO_RATES[code]) {
      showToast('Invalid promo code. Try ZARI30 or WELCOME10.');
      return;
    }
    state.promoCode = code;
    localStorage.setItem(PROMO_KEY, code);
    document.getElementById('promoInput').value = '';
    renderBag();
    showToast(`Promo code ${code} applied!`);
  });

  document.getElementById('removePromoBtn').addEventListener('click', () => {
    state.promoCode = '';
    localStorage.removeItem(PROMO_KEY);
    renderBag();
    showToast('Promo code removed.');
  });

  // Account & Track Order Modals
  document.getElementById('closeAccount').addEventListener('click', closeAccountModal);
  document.getElementById('accountBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'accountBackdrop') closeAccountModal();
  });

  document.querySelectorAll('.js-open-track').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openTrackOrderModal();
    })
  );
  document.getElementById('closeTrackOrder').addEventListener('click', closeTrackOrderModal);
  document.getElementById('trackOrderBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'trackOrderBackdrop') closeTrackOrderModal();
  });
  document.getElementById('trackOrderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    lookupOrder(document.getElementById('trackOrderInput').value);
  });

  // Escape key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
      closeBagDrawer();
      closeWishlistDrawer();
      closeSignInModal();
      closeSignUpModal();
      closeCheckoutModal();
      closeAccountModal();
      closeTrackOrderModal();
    }
  });
});
