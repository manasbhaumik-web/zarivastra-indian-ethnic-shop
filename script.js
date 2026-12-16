/* ==========================================================================
   ZariVastra — Interactive Storefront Script
   Carousels, Quick View Modal, Wishlist, Shopping Bag Drawer & Newsletter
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
  ]
};

const ALL_PRODUCTS = [
  ...PRODUCTS.sarees,
  ...PRODUCTS.dresses,
  ...PRODUCTS.womens,
  ...PRODUCTS.nightwear,
  ...PRODUCTS.housewear,
  ...PRODUCTS.jewellery
];

const CURRENCY_KEY = 'zarivastra_currency';

const state = {
  currency: localStorage.getItem(CURRENCY_KEY) === 'SGD' ? 'SGD' : 'MYR',
  wishlist: new Set(),
  bag: [],
  carousels: {
    sarees: 0,
    dresses: 0,
    womens: 0,
    nightwear: 0,
    housewear: 0,
    jewellery: 0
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
    // ignore storage errors
  }

  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.currency === state.currency);
  });

  renderCarousels();
  Object.keys(state.carousels).forEach(updateCarouselPosition);
  renderBag();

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
  }, 2600);
}

// Render stars HTML
function renderStars(count) {
  let html = '';
  for (let i = 0; i < count; i++) {
    html += '<li><i class="fa-solid fa-star"></i></li>';
  }
  return html;
}

// Render product cards into each carousel track
function renderCarousels() {
  Object.keys(PRODUCTS).forEach((key) => {
    const track = document.getElementById(`track-${key}`);
    if (!track) return;

    track.innerHTML = PRODUCTS[key]
      .map((item) => {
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
      })
      .join('');
  });
}

// Determine how many cards are visible at current viewport width
function getVisibleCount() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 992) return 2;
  return 3;
}

// Update carousel track transform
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

// Shopping Bag Drawer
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

  renderBag();
  showToast(`Added "${product.title}" to your shopping bag.`);
}

function renderBag() {
  const countEl = document.getElementById('bagCount');
  const container = document.getElementById('bagItemsContainer');
  const subtotalEl = document.getElementById('bagSubtotal');

  const totalItems = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalItems;
  subtotalEl.textContent = formatPrice(subtotal);

  if (state.bag.length === 0) {
    container.innerHTML = `<p class="drawer-empty">Your shopping bag is currently empty. Explore our sarees and ethnic dresses to begin.</p>`;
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
      renderBag();
    });
  });

  container.querySelectorAll('.qty-inc').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      state.bag[idx].qty += 1;
      renderBag();
    });
  });

  container.querySelectorAll('.remove-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      state.bag.splice(idx, 1);
      renderBag();
    });
  });
}

function openBagDrawer() {
  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById('bagDrawer').classList.add('open');
}

function closeBagDrawer() {
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.getElementById('bagDrawer').classList.remove('open');
}

// Sticky Header & Active Scroll Spy
function initHeaderBehavior() {
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav > li > a[href^="#"]');
  const sections = ['top', 'sarees', 'dresses', 'womens', 'nightwear', 'housewear', 'jewellery', 'explore']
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
      explore: '#explore'
    };
    const activeHref = groupMap[currentId] || '#top';

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === activeHref);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile Menu Trigger
  const menuTrigger = document.getElementById('menuTrigger');
  const mainNav = document.getElementById('mainNav');

  menuTrigger.addEventListener('click', () => {
    menuTrigger.classList.toggle('active');
    mainNav.classList.toggle('mobile-open');
  });

  // Mobile Submenu Accordion
  document.querySelectorAll('.nav > li.submenu > a').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        trigger.parentElement.classList.toggle('open');
      }
    });
  });

  // Close mobile nav when clicking an anchor link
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
        wishBtn.classList.remove('wishlisted');
        showToast(`Removed "${product.title}" from wishlist.`);
      } else {
        state.wishlist.add(id);
        wishBtn.classList.add('wishlisted');
        showToast(`Saved "${product.title}" to wishlist.`);
      }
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

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('subName').value.trim();
    const email = document.getElementById('subEmail').value.trim();

    if (!name || !email || !email.includes('@')) {
      feedback.textContent = 'Please enter your name and a valid email address.';
      return;
    }

    feedback.textContent = `Welcome, ${name}! Use code ZARI30 at checkout for 30% off your first order.`;
    showToast('Subscribed! Code ZARI30 unlocked for 30% off.');
    form.reset();
  });
}

// Authentication Modals (Sign In / Sign Up) with localStorage demo session
const AUTH_USERS_KEY = 'zarivastra_users';
const AUTH_SESSION_KEY = 'zarivastra_session';

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveStoredUsers(users) {
  try {
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore storage quota errors
  }
}

function getSessionUser() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

function setSessionUser(user) {
  try {
    if (user) {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_SESSION_KEY);
    }
  } catch {
    // ignore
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

  // Header & Footer openers
  document.getElementById('openSignInBtn').addEventListener('click', openSignInModal);
  document.getElementById('openSignUpBtn').addEventListener('click', openSignUpModal);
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

  // Closers & backdrop click
  document.getElementById('closeSignIn').addEventListener('click', closeSignInModal);
  document.getElementById('closeSignUp').addEventListener('click', closeSignUpModal);
  document.getElementById('signInBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'signInBackdrop') closeSignInModal();
  });
  document.getElementById('signUpBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'signUpBackdrop') closeSignUpModal();
  });

  // Switch between Sign In & Sign Up
  document.getElementById('switchToSignUp').addEventListener('click', openSignUpModal);
  document.getElementById('switchToSignIn').addEventListener('click', openSignInModal);

  // Password visibility toggles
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

  // Forgot password helper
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
  document.getElementById('signUpForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signUpName').value.trim();
    const email = document.getElementById('signUpEmail').value.trim().toLowerCase();
    const phone = document.getElementById('signUpPhone').value.trim();
    const password = document.getElementById('signUpPassword').value;
    const confirm = document.getElementById('signUpConfirm').value;
    const errorEl = document.getElementById('signUpError');

    if (!name) {
      errorEl.textContent = 'Please enter your full name.';
      return;
    }
    if (!email || !email.includes('@')) {
      errorEl.textContent = 'Please enter a valid email address.';
      return;
    }
    if (password.length < 6) {
      errorEl.textContent = 'Password must be at least 6 characters.';
      return;
    }
    if (password !== confirm) {
      errorEl.textContent = 'Passwords do not match.';
      return;
    }

    const users = getStoredUsers();
    if (users.some((u) => u.email === email)) {
      errorEl.textContent = 'An account with this email already exists. Please sign in.';
      return;
    }

    const newUser = { name, email, phone, password };
    users.push(newUser);
    saveStoredUsers(users);
    setSessionUser({ name, email });
    updateAuthUI();

    errorEl.textContent = '';
    e.target.reset();
    closeSignUpModal();
    showToast(`Welcome to ZariVastra, ${name.split(' ')[0]}! Account created.`);
  });

  // Sign In Form submit
  document.getElementById('signInForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signInEmail').value.trim().toLowerCase();
    const password = document.getElementById('signInPassword').value;
    const errorEl = document.getElementById('signInError');

    if (!email || !email.includes('@')) {
      errorEl.textContent = 'Please enter a valid email address.';
      return;
    }
    if (!password) {
      errorEl.textContent = 'Please enter your password.';
      return;
    }

    const users = getStoredUsers();
    const match = users.find((u) => u.email === email && u.password === password);

    if (users.length > 0 && !match) {
      const emailExists = users.some((u) => u.email === email);
      errorEl.textContent = emailExists
        ? 'Incorrect password. Please try again.'
        : 'No account found with this email. Please create an account.';
      return;
    }

    const displayName = match ? match.name : email.split('@')[0];
    setSessionUser({ name: displayName, email });
    updateAuthUI();

    errorEl.textContent = '';
    e.target.reset();
    closeSignInModal();
    showToast(`Signed in as ${displayName.split(' ')[0]}. Welcome back!`);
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
  initHeaderBehavior();
  initProductActions();
  initNewsletter();
  initAuthModals();
  renderBag();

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

  // Bag Drawer controls
  document.getElementById('openBagBtn').addEventListener('click', openBagDrawer);
  document.getElementById('closeBagBtn').addEventListener('click', closeBagDrawer);
  document.getElementById('drawerBackdrop').addEventListener('click', closeBagDrawer);
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (state.bag.length === 0) {
      showToast('Add a saree or dress to your bag before checking out.');
      return;
    }
    showToast('Thank you! Proceeding to ZariVastra secure checkout...');
    closeBagDrawer();
  });

  // Escape key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
      closeBagDrawer();
      closeSignInModal();
      closeSignUpModal();
    }
  });
});
