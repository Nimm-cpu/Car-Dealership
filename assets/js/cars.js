// ============================================================
//  Victorline Motors Mombasa — header.js
//  All header interactions: nav, scroll, active states, mobile
// ============================================================

(function () {
  "use strict";

  // ─────────────────────────────────────────────
  //  DOM REFERENCES
  // ─────────────────────────────────────────────
  const header = document.getElementById("header");
  const navLinks = document.querySelectorAll("#header nav ul li a");
  const wrapper = document.getElementById("wrapper");

  // ─────────────────────────────────────────────
  //  1. SCROLL-BASED HEADER SHRINK
  //  Adds .scrolled class to header when user scrolls down
  // ─────────────────────────────────────────────
  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  // ─────────────────────────────────────────────
  //  2. ACTIVE NAV LINK HIGHLIGHT
  //  Highlights the nav link whose article/section is visible
  // ─────────────────────────────────────────────
  function setActiveNav(targetId) {
    navLinks.forEach(function (link) {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (href === "#" + targetId) {
        link.classList.add("active");
      }
    });
  }

  // Listen for Dimension's article open events via hash change
  window.addEventListener("hashchange", function () {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setActiveNav(hash);
    } else {
      // Back to home — clear all actives
      navLinks.forEach((l) => l.classList.remove("active"));
    }
  });

  // Set active on page load if hash exists
  if (window.location.hash) {
    setActiveNav(window.location.hash.replace("#", ""));
  }

  // ─────────────────────────────────────────────
  //  3. NAV LINK CLICK — SMOOTH CLOSE & OPEN
  //  Adds a subtle click ripple + visual feedback
  // ─────────────────────────────────────────────
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      // Remove active from all, set on clicked
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      // Add a brief pulse animation to the link
      link.classList.add("nav-pulse");
      setTimeout(() => link.classList.remove("nav-pulse"), 400);
    });
  });

  // ─────────────────────────────────────────────
  //  4. LOGO CLICK — RETURN TO HOME / CLOSE ARTICLE
  //  Clicking the logo icon resets to the header landing view
  // ─────────────────────────────────────────────
  const logo = document.querySelector("#header .logo");
  if (logo) {
    logo.style.cursor = "pointer";
    logo.setAttribute("title", "Victorline Motors — Home");
    logo.addEventListener("click", function () {
      // Clear the hash to close any open Dimension article
      history.pushState(
        "",
        document.title,
        window.location.pathname + window.location.search
      );

      // Dispatch a popstate so Dimension's main.js picks it up
      window.dispatchEvent(new PopStateEvent("popstate"));

      // Clear active nav
      navLinks.forEach((l) => l.classList.remove("active"));
    });
  }

  // ─────────────────────────────────────────────
  //  5. HEADER ENTRANCE ANIMATION
  //  Staggers in the header elements on first load
  // ─────────────────────────────────────────────
  function runEntranceAnimation() {
    const tagline = document.querySelector(".brand-tagline");
    const h1 = document.querySelector("#header h1");
    const brandSub = document.querySelector(".brand-sub");
    const badges = document.querySelector(".brand-badges");
    const nav = document.querySelector("#header nav");

    const elements = [tagline, h1, brandSub, badges, nav];
    elements.forEach(function (el, i) {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(18px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      el.style.transitionDelay = i * 0.12 + "s";

      // Trigger reflow then animate in
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          el.style.opacity = "";
          el.style.transform = "";
        });
      });
    });
  }

  // Run entrance after a short delay to let Dimension initialize
  setTimeout(runEntranceAnimation, 200);

  // ─────────────────────────────────────────────
  //  6. BRAND BADGES HOVER INTERACTION
  //  Each badge lights up individually on hover
  // ─────────────────────────────────────────────
  const badgeItems = document.querySelectorAll(".brand-badges li");
  badgeItems.forEach(function (badge) {
    badge.addEventListener("mouseenter", function () {
      badge.classList.add("badge-highlight");
    });
    badge.addEventListener("mouseleave", function () {
      badge.classList.remove("badge-highlight");
    });
  });

  // ─────────────────────────────────────────────
  //  7. WHATSAPP FLOAT BUTTON — PULSE AFTER DELAY
  //  Draws attention to the WhatsApp button after 5s
  // ─────────────────────────────────────────────
  const waFloat = document.querySelector(".whatsapp-float");
  if (waFloat) {
    setTimeout(function () {
      waFloat.classList.add("wa-attention");
      setTimeout(function () {
        waFloat.classList.remove("wa-attention");
      }, 2000);
    }, 5000);
  }

  // ─────────────────────────────────────────────
  //  8. KEYBOARD NAVIGATION SUPPORT
  //  Allows Enter key to activate nav links
  // ─────────────────────────────────────────────
  navLinks.forEach(function (link) {
    link.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        link.click();
      }
    });
  });

  // ─────────────────────────────────────────────
  //  9. MOBILE — HIDE LABEL ON SMALL SCREENS
  //  Hides the WhatsApp "Chat with us" text label on mobile
  // ─────────────────────────────────────────────
  function handleResize() {
    const waLabel = document.querySelector(".whatsapp-label");
    if (!waLabel) return;
    if (window.innerWidth < 600) {
      waLabel.style.display = "none";
    } else {
      waLabel.style.display = "";
    }
  }

  window.addEventListener("resize", handleResize, { passive: true });
  handleResize(); // Run once on load

  // ─────────────────────────────────────────────
  //  10. DYNAMIC YEAR IN FOOTER COPYRIGHT
  // ─────────────────────────────────────────────
  const copyright = document.querySelector("#footer .copyright");
  if (copyright) {
    const currentYear = new Date().getFullYear();
    copyright.innerHTML = copyright.innerHTML.replace(/2025/g, currentYear);
  }

  // ─────────────────────────────────────────────
  //  11. CONSOLE BRAND STAMP
  // ─────────────────────────────────────────────
  console.log(
    "%c🚗 Victorline Motors Mombasa",
    "color: #c8972b; font-size: 16px; font-weight: bold;"
  );
  console.log(
    "%cMoi Avenue, Mombasa | +254 723 909 723",
    "color: #aaa; font-size: 12px;"
  );
})();



// ============================================================
//  Victorline Motors Mombasa — cars.js
//  Car inventory + rendering + search / filter / sort logic
// ============================================================

const WA_NUMBER = "254723909723";

// ─────────────────────────────────────────────────────────────
//  CAR INVENTORY
//  HOW TO ADD A CAR:
//  1. Copy any existing car object { ... }
//  2. Change all the values to match your new car
//  3. Set "image" to "images/cars/your-filename.jpg"
//  4. Save the file — it appears in the showroom automatically
// ─────────────────────────────────────────────────────────────
const cars = [
  {
    id: 1,
    name: "Toyota Land Cruiser V8",
    make: "Toyota",
    model: "Land Cruiser",
    type: "SUV",
    year: 2024,
    price: 18500000,
    mileage: 0,
    engine: "4.5L V8 Twin-Turbo Diesel",
    transmission: "Automatic",
    fuel: "Diesel",
    color: "Pearl White",
    condition: "Brand New",
    badge: "Best Seller",
    image: "images/cars/v8.webp",
    features: ["4WD", "Sunroof", "Leather Seats", "360° Camera"],
  },
  {
    id: 2,
    name: "Toyota Prado TX",
    make: "Toyota",
    model: "Prado",
    type: "SUV",
    year: 2024,
    price: 8900000,
    mileage: 0,
    engine: "2.8L 4-Cylinder Diesel",
    transmission: "Automatic",
    fuel: "Diesel",
    color: "Metallic Silver",
    condition: "Brand New",
    badge: "Popular",
    image: "images/cars/prado.webp",
    features: ["4WD", "Sunroof", "Leather Seats", "Rear Camera"],
  },
  {
    id: 3,
    name: "Toyota Fortuner 2.8GD",
    make: "Toyota",
    model: "Fortuner",
    type: "SUV",
    year: 2024,
    price: 6200000,
    mileage: 0,
    engine: "2.8L Diesel",
    transmission: "Automatic",
    fuel: "Diesel",
    color: "Granite Grey",
    condition: "Brand New",
    badge: null,
    image: "images/cars/fortuner.webp",
    features: ["4WD", "Leather Seats", "Touchscreen", "Cruise Control"],
  },
  {
    id: 4,
    name: "Toyota Hilux Double Cab",
    make: "Toyota",
    model: "Hilux",
    type: "Pickup",
    year: 2024,
    price: 4800000,
    mileage: 0,
    engine: "2.8L GD-6 Diesel",
    transmission: "Automatic",
    fuel: "Diesel",
    color: "Nebula Blue",
    condition: "Brand New",
    badge: null,
    image: "images/cars/double-cab.webp",
    features: ["4WD", "Diff Lock", "Tow Bar", "Bull Bar"],
  },
  {
    id: 5,
    name: "Toyota Camry 2.5 SE",
    make: "Toyota",
    model: "Camry",
    type: "Sedan",
    year: 2024,
    price: 4200000,
    mileage: 0,
    engine: "2.5L 4-Cylinder Petrol",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Midnight Black",
    condition: "Brand New",
    badge: null,
    image: "images/cars/camry.jpg",
    features: ["Leather Seats", "Apple CarPlay", "Wireless Charging", "Lane Assist"],
  },
  {
    id: 6,
    name: "Mercedes-Benz GLE 300d",
    make: "Mercedes",
    model: "GLE 300d",
    type: "SUV",
    year: 2024,
    price: 14500000,
    mileage: 0,
    engine: "2.0L 4-Cylinder Diesel",
    transmission: "9-Speed Automatic",
    fuel: "Diesel",
    color: "Obsidian Black",
    condition: "Brand New",
    badge: "Luxury",
    image: "images/cars/gle.jpg",
    features: ["Airmatic Suspension", "Burmester Sound", "Panoramic Roof", "MBUX"],
  },
  {
    id: 7,
    name: "Mercedes-Benz C200 AMG",
    make: "Mercedes",
    model: "C200",
    type: "Sedan",
    year: 2024,
    price: 8200000,
    mileage: 0,
    engine: "1.5L EQ Boost Petrol",
    transmission: "9-Speed Automatic",
    fuel: "Petrol",
    color: "Polar White",
    condition: "Brand New",
    badge: "Luxury",
    image: "images/cars/c200.jpg",
    features: ["AMG Pack", "Digital Dashboard", "Panoramic Roof", "Heated Seats"],
  },
  {
    id: 8,
    name: "BMW X5 xDrive30d",
    make: "BMW",
    model: "X5",
    type: "SUV",
    year: 2024,
    price: 13800000,
    mileage: 0,
    engine: "3.0L 6-Cylinder Diesel",
    transmission: "8-Speed Steptronic",
    fuel: "Diesel",
    color: "Sophisto Grey",
    condition: "Brand New",
    badge: "Luxury",
    image: "images/cars/x5.jpg",
    features: ["xDrive AWD", "Panoramic Roof", "Harman Kardon", "Gesture Control"],
  },
  {
    id: 9,
    name: "BMW 3 Series 320i",
    make: "BMW",
    model: "3 Series",
    type: "Sedan",
    year: 2024,
    price: 6800000,
    mileage: 0,
    engine: "2.0L TwinPower Turbo",
    transmission: "8-Speed Automatic",
    fuel: "Petrol",
    color: "Alpine White",
    condition: "Brand New",
    badge: null,
    image: "images/cars/320i.jpg",
    features: ["Live Cockpit Pro", "Parking Assistant", "Heated Seats", "Sport Pack"],
  },
  {
    id: 10,
    name: "Subaru Outback 2.5i",
    make: "Subaru",
    model: "Outback",
    type: "SUV",
    year: 2024,
    price: 4500000,
    mileage: 0,
    engine: "2.5L Boxer Petrol",
    transmission: "CVT Automatic",
    fuel: "Petrol",
    color: "Jasper Green",
    condition: "Brand New",
    badge: null,
    image: "images/cars/outback.jpg",
    features: ["Symmetrical AWD", "EyeSight Safety", "X-Mode", "Panoramic Roof"],
  },
  {
    id: 11,
    name: "Subaru Forester e-Boxer",
    make: "Subaru",
    model: "Forester",
    type: "SUV",
    year: 2024,
    price: 3800000,
    mileage: 0,
    engine: "2.0L e-Boxer Hybrid",
    transmission: "CVT Automatic",
    fuel: "Hybrid",
    color: "Crystal White",
    condition: "Brand New",
    badge: "Eco",
    image: "images/cars/forester.webp",
    features: ["AWD", "EyeSight", "Panoramic Roof", "Hybrid Engine"],
  },
  {
    id: 12,
    name: "Land Rover Defender 110",
    make: "Land Rover",
    model: "Defender",
    type: "SUV",
    year: 2024,
    price: 16500000,
    mileage: 0,
    engine: "3.0L Inline-6 Diesel",
    transmission: "8-Speed Automatic",
    fuel: "Diesel",
    color: "Santorini Black",
    condition: "Brand New",
    badge: "Premium",
    image: "images/cars/defender.jpg",
    features: ["Terrain Response 2", "Air Suspension", "ClearSight Camera", "Meridian Audio"],
  },
  {
    id: 13,
    name: "Land Rover Discovery Sport",
    make: "Land Rover",
    model: "Discovery Sport",
    type: "SUV",
    year: 2024,
    price: 9200000,
    mileage: 0,
    engine: "2.0L TD4 Diesel",
    transmission: "9-Speed Automatic",
    fuel: "Diesel",
    color: "Fuji White",
    condition: "Brand New",
    badge: null,
    image: "images/cars/disco-sport.jpg",
    features: ["7-Seater", "Terrain Response", "Pivi Pro", "Heated Seats"],
  },
  {
    id: 14,
    name: "Hyundai Tucson 1.6T",
    make: "Hyundai",
    model: "Tucson",
    type: "SUV",
    year: 2024,
    price: 3200000,
    mileage: 0,
    engine: "1.6L Turbo Petrol",
    transmission: "7-Speed DCT",
    fuel: "Petrol",
    color: "Amazon Grey",
    condition: "Brand New",
    badge: null,
    image: "images/cars/tucson.jpg",
    features: ["SmartSense Safety", "Wireless CarPlay", "Panoramic Roof", "Heated Seats"],
  },
  {
    id: 15,
    name: "Hyundai Santa Fe 2.2",
    make: "Hyundai",
    model: "Santa Fe",
    type: "SUV",
    year: 2024,
    price: 5100000,
    mileage: 0,
    engine: "2.2L CRDi Diesel",
    transmission: "8-Speed Automatic",
    fuel: "Diesel",
    color: "Hampton Grey",
    condition: "Brand New",
    badge: null,
    image: "images/cars/santa-fe.jpg",
    features: ["7-Seater", "AWD", "Digital Key", "Remote Smart Parking"],
  },
  {
    id: 16,
    name: "Mazda CX-5 2.5 AWD",
    make: "Mazda",
    model: "CX-5",
    type: "SUV",
    year: 2024,
    price: 4100000,
    mileage: 0,
    engine: "2.5L SkyActiv Petrol",
    transmission: "6-Speed Automatic",
    fuel: "Petrol",
    color: "Soul Red Crystal",
    condition: "Brand New",
    badge: null,
    image: "images/cars/cx5.jpg",
    features: ["i-Activ AWD", "Bose Sound", "Heads-Up Display", "360° Monitor"],
  },
  {
    id: 17,
    name: "Mazda CX-30",
    make: "Mazda",
    model: "CX-30",
    type: "Hatchback",
    year: 2024,
    price: 3000000,
    mileage: 0,
    engine: "2.0L SkyActiv-X",
    transmission: "6-Speed Automatic",
    fuel: "Petrol",
    color: "Polymetal Grey",
    condition: "Brand New",
    badge: null,
    image: "images/cars/cx30.jpg",
    features: ["i-Activsense", "Wireless CarPlay", "Rear Camera", "LED Headlights"],
  },
  {
    id: 18,
    name: "Mitsubishi Pajero Sport",
    make: "Mitsubishi",
    model: "Pajero Sport",
    type: "SUV",
    year: 2024,
    price: 5500000,
    mileage: 0,
    engine: "2.4L MIVEC Diesel",
    transmission: "8-Speed Automatic",
    fuel: "Diesel",
    color: "Sterling Silver",
    condition: "Brand New",
    badge: null,
    image: "images/cars/pajero-sport.jpg",
    features: ["Super Select 4WD", "Rock Mode", "Apple CarPlay", "Rockford Audio"],
  },
  {
    id: 19,
    name: "Mitsubishi Eclipse Cross",
    make: "Mitsubishi",
    model: "Eclipse Cross",
    type: "Hatchback",
    year: 2024,
    price: 3400000,
    mileage: 0,
    engine: "1.5L Turbo Petrol",
    transmission: "CVT Automatic",
    fuel: "Petrol",
    color: "Red Diamond",
    condition: "Brand New",
    badge: null,
    image: "images/cars/eclipse-cross.jpg",
    features: ["S-AWC", "Touchpad Controller", "Rear Camera", "LED Headlamps"],
  },
  {
    id: 20,
    name: "Toyota Corolla Cross HEV",
    make: "Toyota",
    model: "Corolla Cross",
    type: "SUV",
    year: 2024,
    price: 3600000,
    mileage: 0,
    engine: "1.8L Hybrid",
    transmission: "CVT Automatic",
    fuel: "Hybrid",
    color: "Platinum White",
    condition: "Brand New",
    badge: "Eco",
    image: "images/cars/corolla-cross.jpg",
    features: ["Hybrid Engine", "Toyota Safety Sense", "Wireless CarPlay", "Rear Camera"],
  },
];


// ─────────────────────────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────────────────────────

function formatPrice(amount) {
  return "KES " + amount.toLocaleString("en-KE");
}

function badgeClass(badge) {
  const map = {
    "Best Seller": "badge-bestseller",
    "Popular":     "badge-popular",
    "Luxury":      "badge-luxury",
    "Premium":     "badge-premium",
    "Eco":         "badge-eco",
  };
  return map[badge] || "badge-new";
}

function waLink(car) {
  const msg = encodeURIComponent(
    `Hello Victorline Motors! I'm interested in the *${car.year} ${car.name}* listed at ${formatPrice(car.price)}. Please send more details. 🚗`
  );
  return `https://wa.me/${WA_NUMBER}?text=${msg}`;
}

function placeholderHTML(make) {
  return `<div class="img-placeholder"><i class="fas fa-car"></i><span>${make}</span></div>`;
}


// ─────────────────────────────────────────────────────────────
//  CARD BUILDER
// ─────────────────────────────────────────────────────────────
function buildCard(car) {
  const badge = car.badge
    ? `<span class="car-badge ${badgeClass(car.badge)}">${car.badge}</span>`
    : "";

  const imageInner = car.image
    ? `<img src="${car.image}" alt="${car.name}" loading="lazy"
           onerror="this.outerHTML='<div class=&quot;img-placeholder&quot;><i class=&quot;fas fa-car&quot;></i><span>${car.make}</span></div>'">`
    : `<div class="img-placeholder"><i class="fas fa-car"></i><span>${car.make}</span></div>`;

  const features = car.features
    .map(f => `<span class="car-feature-tag">${f}</span>`)
    .join("");

  const mileageDisplay = car.mileage === 0
    ? "Brand New"
    : car.mileage.toLocaleString("en-KE") + " km";

  return `
    <div class="car-card"
         data-make="${car.make}"
         data-type="${car.type}"
         data-price="${car.price}"
         data-year="${car.year}"
         data-name="${car.name.toLowerCase()}"
         data-model="${car.model.toLowerCase()}">

      <div class="car-card-image">
        ${imageInner}
        ${badge}
        <span class="car-condition">${car.condition}</span>
      </div>

      <div class="car-card-body">
        <p class="car-make">${car.make}</p>
        <h3 class="car-name">${car.name}</h3>

        <div class="car-specs">
          <span class="car-spec-pill"><i class="fas fa-calendar-days"></i>${car.year}</span>
          <span class="car-spec-pill"><i class="fas fa-gas-pump"></i>${car.fuel}</span>
          <span class="car-spec-pill"><i class="fas fa-palette"></i>${car.color}</span>
        </div>

        <div class="car-details">
          <div class="car-detail-item">
            <span class="car-detail-label">Engine</span>
            <span class="car-detail-value">${car.engine}</span>
          </div>
          <div class="car-detail-item">
            <span class="car-detail-label">Transmission</span>
            <span class="car-detail-value">${car.transmission}</span>
          </div>
          <div class="car-detail-item">
            <span class="car-detail-label">Body Type</span>
            <span class="car-detail-value">${car.type}</span>
          </div>
          <div class="car-detail-item">
            <span class="car-detail-label">Mileage</span>
            <span class="car-detail-value">${mileageDisplay}</span>
          </div>
        </div>

        <div class="car-features">${features}</div>
      </div>

      <div class="car-card-footer">
        <div class="car-price">
          <span class="car-price-label">Price</span>
          <span class="car-price-amount">${formatPrice(car.price)}</span>
          <span class="car-price-sub">Negotiable &middot; Financing available</span>
        </div>
        <a href="${waLink(car)}" target="_blank" rel="noopener" class="car-enquire-btn">
          <i class="fab fa-whatsapp"></i> Enquire
        </a>
      </div>
    </div>
  `;
}


// ─────────────────────────────────────────────────────────────
//  RENDER
// ─────────────────────────────────────────────────────────────
function renderCars(list) {
  const grid      = document.getElementById("carGrid");
  const noResults = document.getElementById("noResults");
  const count     = document.getElementById("resultsCount");

  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = "";
    noResults.style.display = "block";
    if (count) count.innerHTML = "Showing <strong>0</strong> vehicles";
    return;
  }

  noResults.style.display = "none";
  grid.innerHTML = list.map(buildCard).join("");
  if (count) {
    count.innerHTML =
      `Showing <strong>${list.length}</strong> of <strong>${cars.length}</strong> vehicles`;
  }
}


// ─────────────────────────────────────────────────────────────
//  FILTER + SORT ENGINE
// ─────────────────────────────────────────────────────────────
function applyFilters() {
  const query    = (document.getElementById("searchInput").value || "").trim().toLowerCase();
  const makeVal  = document.getElementById("makeFilter").value;
  const typeVal  = document.getElementById("typeFilter").value;
  const priceVal = document.getElementById("priceFilter").value;
  const sortVal  = document.getElementById("sortFilter").value;

  let result = cars.filter(car => {
    // Search: name, make, model, fuel, type, year
    const matchSearch =
      !query ||
      car.name.toLowerCase().includes(query)  ||
      car.make.toLowerCase().includes(query)  ||
      car.model.toLowerCase().includes(query) ||
      car.fuel.toLowerCase().includes(query)  ||
      car.type.toLowerCase().includes(query)  ||
      String(car.year).includes(query);

    const matchMake  = !makeVal || car.make === makeVal;
    const matchType  = !typeVal || car.type === typeVal;

    let matchPrice = true;
    if (priceVal) {
      const [min, max] = priceVal.split("-").map(Number);
      matchPrice = car.price >= min && car.price <= max;
    }

    return matchSearch && matchMake && matchType && matchPrice;
  });

  // Sorting
  switch (sortVal) {
    case "price-asc":  result.sort((a, b) => a.price - b.price); break;
    case "price-desc": result.sort((a, b) => b.price - a.price); break;
    case "name-asc":   result.sort((a, b) => a.name.localeCompare(b.name)); break;
    case "year-desc":  result.sort((a, b) => b.year - a.year); break;
  }

  renderCars(result);
}


// ─────────────────────────────────────────────────────────────
//  EVENT LISTENERS
// ─────────────────────────────────────────────────────────────
function attachListeners() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  // Debounced search
  let debounceTimer;
  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyFilters, 220);
  });

  ["makeFilter", "typeFilter", "priceFilter", "sortFilter"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", applyFilters);
  });
}


// ─────────────────────────────────────────────────────────────
//  DIMENSION TEMPLATE INTEGRATION
//  Dimension hides/shows <article> panels dynamically.
//  We observe #showroom for the 'active' class, then init.
// ─────────────────────────────────────────────────────────────
let showroomReady = false;

function initShowroom() {
  if (showroomReady) return;
  showroomReady = true;
  renderCars(cars);
  attachListeners();
}

function watchForShowroom() {
  const article = document.getElementById("showroom");
  if (!article) return;

  // Already active (e.g. URL hash on load)
  if (article.classList.contains("active")) {
    initShowroom();
    return;
  }

  const observer = new MutationObserver(() => {
    if (article.classList.contains("active")) {
      setTimeout(initShowroom, 120);
      observer.disconnect();
    }
  });

  observer.observe(article, { attributes: true, attributeFilter: ["class", "style"] });
}

document.addEventListener("DOMContentLoaded", () => {
  watchForShowroom();

  // Fallback: also try after a short delay in case Dimension fires early
  setTimeout(() => {
    if (!showroomReady && document.getElementById("carGrid")) {
      initShowroom();
    }
  }, 500);
});