/**
 * STOKES - AUTOMOTIVE AFTERMARKET PRECISION
 * Global Interactive Scripts, Language Switcher, FAQs & Vehicle Filter Engine
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // --- Mobile Hamburger Menu ---
    var burger = document.getElementById('burger-btn');
    var nav = document.getElementById('main-nav');
    if (burger && nav) {
      burger.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', isOpen);
      });
    }

    // --- Search Input UX (Opens in same tab) ---
    var searchForm = document.getElementById('search-form');
    var searchInput = document.getElementById('search-input');
    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = searchInput.value.trim();
        if (q) {
          // If query matches a part card on the current page, scroll to it smoothly
          var lowerQ = q.toLowerCase();
          var matchedCard = null;
          var cards = document.querySelectorAll('.part-card');
          cards.forEach(function (c) {
            if (c.textContent.toLowerCase().indexOf(lowerQ) !== -1 && !matchedCard) {
              matchedCard = c;
            }
          });
          if (matchedCard) {
            matchedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            matchedCard.style.outline = '3px solid #C8102E';
            matchedCard.style.outlineOffset = '4px';
            setTimeout(function () { matchedCard.style.outline = ''; }, 2500);
            showToast('Found part category for: "' + q + '"');
          } else {
            window.location.href = 'vehicle-compatibility.html?q=' + encodeURIComponent(q);
          }
        }
      });
    }

    // --- 5-Language Translator Dropdown Engine ---
    initLanguageTranslator();

    // --- Non-working Login & Sign Up Buttons (Visual Demo Only) ---
    initAuthButtons();

    // --- Hero 4-Step Vehicle Filter Box (Right Side of Hero) ---
    initHeroVehicleFilter();

    // --- Technical Video & Testing Hub with Vertical Filters ---
    initVideoHub();

    // --- Premium Technical Excellence Section (Netflix-Inspired Gear Video) ---
    initTechnicalExcellenceSection();

    // --- Interactive Part Cards Specification Modal ---
    initPartCardsModal();

    // --- FAQ Accordion Logic ---
    initFaqAccordion();

    // --- Sticky Sub-Navigation Active States on Scroll ---
    initStickySubnav();

    // --- Initialize Vehicle Compatibility Filter (if present on page) ---
    initVehicleFilter();

    // --- Initialize Contact Form validation (if present) ---
    initContactForm();

    // --- Initialize Newsletter Forms ---
    initNewsletterForms();

    // --- Floating Back to Top Button ---
    initBackToTop();

    // --- Animated Stat & Metric Counters ---
    initAnimatedCounters();
  });

  // --- 5-Language Translator System (EN, DE, FR, ES, IT) ---
  function loadI18nScript(cb) {
    if (window.StokesI18n) return cb();
    var s = document.createElement('script');
    s.src = 'i18n.js';
    s.onload = cb;
    s.onerror = cb;
    document.head.appendChild(s);
  }

  function initLanguageTranslator() {
    var langToggle = document.getElementById('lang-toggle-btn');
    var langMenu = document.getElementById('lang-menu');
    var currentLangCode = document.getElementById('current-lang-code');

    if (!langToggle || !langMenu) return;

    function updateMenuUi(code) {
      var langButtons = langMenu.querySelectorAll('button[data-lang]');
      langButtons.forEach(function (b) {
        var bCode = b.getAttribute('data-lang');
        var isMatch = bCode === code;
        b.classList.toggle('active', isMatch);
        var check = b.querySelector('span');
        if (isMatch && !check) {
          var sp = document.createElement('span');
          sp.textContent = '✓';
          b.appendChild(sp);
        } else if (!isMatch && check) {
          check.remove();
        }
      });
      if (currentLangCode) {
        currentLangCode.textContent = code;
      }
    }

    loadI18nScript(function () {
      if (window.StokesI18n) {
        var saved = window.StokesI18n.getSavedLanguage();
        updateMenuUi(saved);
        if (saved !== 'EN') {
          window.StokesI18n.setLanguage(saved);
        }
      }
    });

    langToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = langMenu.classList.toggle('open');
      langToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', function (e) {
      if (!langMenu.contains(e.target) && e.target !== langToggle) {
        langMenu.classList.remove('open');
        langToggle.setAttribute('aria-expanded', 'false');
      }
    });

    var langButtons = langMenu.querySelectorAll('button[data-lang]');
    langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-lang');
        var name = btn.getAttribute('data-name');

        updateMenuUi(code);
        langMenu.classList.remove('open');
        langToggle.setAttribute('aria-expanded', 'false');

        loadI18nScript(function () {
          if (window.StokesI18n) {
            window.StokesI18n.setLanguage(code).then(function () {
              showToast('Language switched to ' + name + ' (' + code + ')');
            });
          } else {
            showToast('Language switched to ' + name + ' (' + code + ')');
          }
        });
      });
    });
  }

  // --- Admin Login & B2B Registration Buttons ---
  function initAuthButtons() {
    var loginBtns = document.querySelectorAll('.btn-auth-login');
    var signupBtns = document.querySelectorAll('.btn-auth-signup');

    loginBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = 'admin-login.html';
      });
    });

    signupBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = 'contact-form.html';
      });
    });
  }

  // --- Lightweight Toast Notification ---
  function showToast(message) {
    var existingToast = document.getElementById('stokes-toast');
    if (existingToast) {
      existingToast.remove();
    }

    var toast = document.createElement('div');
    toast.id = 'stokes-toast';
    toast.style.position = 'fixed';
    toast.style.bottom = '24px';
    toast.style.right = '24px';
    toast.style.zIndex = '9999';
    toast.style.background = '#191919';
    toast.style.color = '#FFFFFF';
    toast.style.padding = '14px 22px';
    toast.style.borderRadius = '3px';
    toast.style.fontSize = '14px';
    toast.style.boxShadow = '0 8px 24px rgba(0,0,0,0.25)';
    toast.style.borderLeft = '4px solid #C8102E';
    toast.style.maxWidth = '360px';
    toast.style.lineHeight = '1.5';
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(function () {
      toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 400);
    }, 3800);
  }

  // --- FAQ Accordions ---
  function initFaqAccordion() {
    var faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      var question = item.querySelector('.faq-question');
      if (question) {
        question.addEventListener('click', function () {
          var isActive = item.classList.contains('active');
          // Close others
          faqItems.forEach(function (other) { other.classList.remove('active'); });
          if (!isActive) {
            item.classList.add('active');
          }
        });
      }
    });
  }

  // --- Sticky Sub-Navigation Link Highlights ---
  function initStickySubnav() {
    var links = document.querySelectorAll('.sticky-subnav .subnav-link');
    if (!links.length) return;

    window.addEventListener('scroll', function () {
      var fromTop = window.scrollY + 140;
      links.forEach(function (link) {
        var section = document.querySelector(link.hash);
        if (section) {
          if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
            links.forEach(function (l) { l.classList.remove('active'); });
            link.classList.add('active');
          }
        }
      });
    });
  }

  // --- Comprehensive Vehicle Compatibility Catalog Database ---
  var VEHICLE_DATABASE = {
    "BMW": {
      "3 Series (G20/F30)": {
        engines: ["318i 2.0 B48 (156 HP)", "320i 2.0 B48 (184 HP)", "320d 2.0 B47 (190 HP)", "330i 2.0 B48 (258 HP)", "M340i xDrive 3.0 B58 (374 HP)"],
        years: [2018, 2024],
        parts: [
          { sku: "STK-FL-3012", category: "Filters", partName: "High-Efficiency Oil Filter Insert", oem: "11 42 8 575 211", status: "In Stock" },
          { sku: "STK-BR-4190", category: "Brakes", partName: "High-Carbon Ventilated Front Brake Disc 348mm", oem: "34 11 6 878 882", status: "In Stock" },
          { sku: "STK-SS-7214", category: "Steering & Suspension", partName: "Aluminum Track Control Arm Front Left", oem: "31 12 6 855 741", status: "In Stock" },
          { sku: "STK-BJ-8105", category: "Ball Joints", partName: "Reinforced Front Axle Ball Joint Assembly", oem: "31 12 6 852 991", status: "In Stock" },
          { sku: "STK-ENG-9320", category: "Engine Components", partName: "Hydraulic Engine Mount Right Hydro-Bush", oem: "22 11 6 875 630", status: "In Stock" }
        ]
      },
      "5 Series (G30/F10)": {
        engines: ["520d 2.0 B47 (190 HP)", "530d 3.0 B57 (265 HP)", "530i 2.0 B48 (252 HP)", "540i 3.0 B58 (340 HP)"],
        years: [2017, 2024],
        parts: [
          { sku: "STK-FL-3045", category: "Filters", partName: "Active Carbon Dual Cabin Air Filter Set", oem: "64 11 9 382 872", status: "In Stock" },
          { sku: "STK-BR-4205", category: "Brakes", partName: "Low-Dust Ceramic Rear Brake Pad Set", oem: "34 21 6 867 175", status: "In Stock" },
          { sku: "STK-SS-7230", category: "Steering & Suspension", partName: "Heavy-Duty Stabilizer Anti-Roll Bar Link", oem: "31 35 6 865 307", status: "In Stock" },
          { sku: "STK-ENG-9355", category: "Engine Components", partName: "Vibration Damper Crankshaft Pulley", oem: "11 23 8 573 999", status: "In Stock" }
        ]
      },
      "X5 (G05)": {
        engines: ["xDrive30d 3.0 B57 (265 HP)", "xDrive40i 3.0 B58 (340 HP)", "M50d 3.0 Quad-Turbo (400 HP)"],
        years: [2018, 2024],
        parts: [
          { sku: "STK-BR-4310", category: "Brakes", partName: "Heavy Duty 395mm 2-Piece Composite Brake Disc", oem: "34 11 6 887 400", status: "In Stock" },
          { sku: "STK-SS-7390", category: "Steering & Suspension", partName: "Air Suspension Strut Wishbone Assembly", oem: "31 10 6 893 543", status: "In Stock" }
        ]
      }
    },
    "Mercedes-Benz": {
      "C-Class (W205/W206)": {
        engines: ["C 180 1.5 M264 (170 HP)", "C 200 1.5 EQ Boost (204 HP)", "C 220 d 2.0 OM654 (200 HP)", "C 300 2.0 M254 (258 HP)"],
        years: [2015, 2024],
        parts: [
          { sku: "STK-FL-3108", category: "Filters", partName: "Multi-Stage Fuel Filter with Water Separator", oem: "A 654 092 01 00", status: "In Stock" },
          { sku: "STK-BR-4250", category: "Brakes", partName: "Perforated Front Brake Rotor 330mm", oem: "A 000 421 21 12", status: "In Stock" },
          { sku: "STK-BJ-8140", category: "Ball Joints & Tie Rods", partName: "Precision Tie Rod End Axial Joint (Left/Right)", oem: "A 205 330 63 01", status: "In Stock" },
          { sku: "STK-ENG-9410", category: "Engine Components", partName: "Active Hydraulic Engine Mounting System", oem: "A 205 240 60 00", status: "In Stock" }
        ]
      },
      "E-Class (W213)": {
        engines: ["E 200 d 2.0 OM654 (160 HP)", "E 220 d 2.0 OM654 (194 HP)", "E 300 e Plug-in Hybrid (320 HP)", "E 400 d 2.9 OM656 (340 HP)"],
        years: [2016, 2024],
        parts: [
          { sku: "STK-FL-3120", category: "Filters", partName: "Micro-Pore Engine Air Filter Cartridge", oem: "A 654 094 00 04", status: "In Stock" },
          { sku: "STK-SS-7310", category: "Steering & Suspension", partName: "Multi-Link Front Axle Upper Control Arm", oem: "A 213 330 21 00", status: "In Stock" },
          { sku: "STK-BR-4285", category: "Brakes", partName: "Electronic Brake Caliper Actuator Servo", oem: "A 222 906 38 01", status: "In Stock" }
        ]
      }
    },
    "Audi": {
      "A4 (B9/8W)": {
        engines: ["35 TFSI 2.0 (150 HP)", "40 TDI 2.0 (190 HP)", "45 TFSI 2.0 quattro (245 HP)", "S4 TDI 3.0 V6 (347 HP)"],
        years: [2015, 2024],
        parts: [
          { sku: "STK-FL-3204", category: "Filters", partName: "Synthetic Media Oil Filter with O-Ring", oem: "06L 115 562 B", status: "In Stock" },
          { sku: "STK-SS-7412", category: "Steering & Suspension", partName: "Five-Link Front Suspension Track Control Arm", oem: "8W0 407 151 D", status: "In Stock" },
          { sku: "STK-BR-4320", category: "Brakes", partName: "Vented Front Brake Rotor 314mm Geomet Coated", oem: "8W0 615 301 T", status: "In Stock" },
          { sku: "STK-BJ-8210", category: "Ball Joints", partName: "Lower Suspension Ball Joint with Locknuts", oem: "8W0 407 689 C", status: "In Stock" }
        ]
      },
      "A6 (C8/4K)": {
        engines: ["40 TDI 2.0 MHEV (204 HP)", "45 TFSI 2.0 MHEV (245 HP)", "50 TDI 3.0 V6 quattro (286 HP)"],
        years: [2018, 2024],
        parts: [
          { sku: "STK-FL-3250", category: "Filters", partName: "HEPA Anti-Allergen Cabin Air Filter", oem: "4M0 819 439 B", status: "In Stock" },
          { sku: "STK-ENG-9520", category: "Engine Components", partName: "Hydraulic Engine Mount with Electric Solenoid", oem: "4M0 199 371 FA", status: "In Stock" }
        ]
      }
    },
    "Volkswagen": {
      "Golf VII / VIII": {
        engines: ["1.0 TSI EA211 (110 HP)", "1.5 eTSI Evo EA211 (150 HP)", "2.0 TDI EA288 (150 HP)", "2.0 TSI GTI EA888 (245 HP)"],
        years: [2012, 2024],
        parts: [
          { sku: "STK-FL-3301", category: "Filters", partName: "LongLife Engine Oil Filter Element", oem: "04E 115 561 H", status: "In Stock" },
          { sku: "STK-BR-4402", category: "Brakes", partName: "Front Performance Brake Pads with Shims", oem: "5Q0 698 151 AH", status: "In Stock" },
          { sku: "STK-SS-7510", category: "Steering & Suspension", partName: "Sheet Metal Reinforced Front Control Arm", oem: "5Q0 407 151 J", status: "In Stock" },
          { sku: "STK-ENG-9602", category: "Engine Components", partName: "Pendulum Torque Support Transmission Mount", oem: "5Q0 199 855 AA", status: "In Stock" }
        ]
      },
      "Passat (B8)": {
        engines: ["1.4 TSI EA211 (150 HP)", "2.0 TDI EA288 (150 HP)", "2.0 BiTDI EA288 (240 HP)"],
        years: [2014, 2024],
        parts: [
          { sku: "STK-FL-3320", category: "Filters", partName: "High Capacity Diesel Fuel Filter Element", oem: "5Q0 127 177 B", status: "In Stock" },
          { sku: "STK-SS-7530", category: "Steering & Suspension", partName: "Stabilizer Drop Link Front Axle", oem: "5Q0 411 315 A", status: "In Stock" }
        ]
      }
    },
    "Toyota": {
      "Corolla (E210)": {
        engines: ["1.8 Hybrid 2ZR-FXE (122 HP)", "2.0 Hybrid M20A-FXS (184 HP)", "1.2 Turbo 8NR-FTS (116 HP)"],
        years: [2018, 2024],
        parts: [
          { sku: "STK-FL-3401", category: "Filters", partName: "Denso-Spec Spin-On Oil Filter with Anti-Drainback", oem: "04152-YZZA6", status: "In Stock" },
          { sku: "STK-BR-4510", category: "Brakes", partName: "Ceramic Low-Noise Front Brake Pad Set", oem: "04465-02420", status: "In Stock" },
          { sku: "STK-SS-7610", category: "Steering & Suspension", partName: "Front Lower Ball Joint Cast Iron Assembly", oem: "43330-09750", status: "In Stock" }
        ]
      }
    }
  };

  // =========================================================================
  // DYNAMIC EXTERNAL VEHICLE DATA LOADER (CSV / XLSX with Automatic Updates)
  // =========================================================================
  var vehicleDataState = {
    db: null,
    lastContentHash: '',
    sourceType: 'none',
    isLoading: false,
    subscribers: []
  };

  function parseCSV(text) {
    var lines = [];
    var row = [];
    var inQuotes = false;
    var cur = '';
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      var next = text[i + 1];
      if (c === '"') {
        if (inQuotes && next === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (c === ',' && !inQuotes) {
        row.push(cur.trim());
        cur = '';
      } else if ((c === '\r' || c === '\n') && !inQuotes) {
        if (c === '\r' && next === '\n') i++;
        row.push(cur.trim());
        if (row.some(function (cell) { return cell.length > 0; })) {
          lines.push(row);
        }
        row = [];
        cur = '';
      } else {
        cur += c;
      }
    }
    if (cur.length > 0 || row.length > 0) {
      row.push(cur.trim());
      if (row.some(function (cell) { return cell.length > 0; })) {
        lines.push(row);
      }
    }
    return lines;
  }

  function parseModelAndYearRange(modelRaw, fallbackYearRaw) {
    var raw = String(modelRaw || '').trim();
    var rangeMatch = raw.match(/^(.*?)\s+(\d{4})\s*-\s*(\d{4})?\s*$/);
    if (rangeMatch) {
      var startY = parseInt(rangeMatch[2], 10);
      var endY = rangeMatch[3] ? parseInt(rangeMatch[3], 10) : 2027;
      return {
        model: rangeMatch[1].trim(),
        startYear: startY,
        endYear: Math.max(startY, endY)
      };
    }
    var singleMatch = raw.match(/^(.*?)\s+(\d{4})\s*$/);
    if (singleMatch && !fallbackYearRaw) {
      var yr = parseInt(singleMatch[2], 10);
      return { model: singleMatch[1].trim(), startYear: yr, endYear: yr };
    }
    var currentYear = new Date().getFullYear();
    var startYear = 2010;
    var endYear = currentYear;
    var yStr = String(fallbackYearRaw || '').trim();
    var yMatches = yStr.match(/(\d{4})\s*[-–—/]\s*(\d{4}|present|current)?/i);
    if (yMatches) {
      startYear = parseInt(yMatches[1], 10);
      endYear = !yMatches[2] ? 2027 : (/present|current/i.test(yMatches[2]) ? currentYear : parseInt(yMatches[2], 10));
    } else {
      var singleY = yStr.match(/\b(19\d\d|20\d\d)\b/);
      if (singleY) {
        startYear = parseInt(singleY[1], 10);
        endYear = startYear;
      }
    }
    if (isNaN(startYear) || startYear < 1950) startYear = 2000;
    if (isNaN(endYear) || endYear > 2100) endYear = 2027;
    if (startYear > endYear) {
      var tmp = startYear;
      startYear = endYear;
      endYear = tmp;
    }
    return { model: raw, startYear: startYear, endYear: endYear };
  }

  function buildVehicleDatabaseFromRows(rows) {
    if (!rows || rows.length < 2) return null;
    var headers = rows[0].map(function (h) { return String(h || '').trim().toLowerCase(); });

    var brandIdx = headers.findIndex(function (h) { return /^(brand|make|manufacturer)$/i.test(h); });
    if (brandIdx === -1) brandIdx = headers.findIndex(function (h) { return /brand|make/i.test(h); });
    if (brandIdx === -1) brandIdx = 0;

    var modelIdx = headers.findIndex(function (h) { return /^(model|car\s*model)$/i.test(h); });
    if (modelIdx === -1) modelIdx = headers.findIndex(function (h) { return /model/i.test(h); });
    if (modelIdx === -1) modelIdx = 1;

    var isWideSubmodelCsv = headers.slice(2).some(function (h) { return /submodel/i.test(h); });
    var yearIdx = isWideSubmodelCsv ? -1 : headers.findIndex(function (h) { return /^(year|model\s*year|year\s*range)$/i.test(h); });
    if (!isWideSubmodelCsv && yearIdx === -1) yearIdx = headers.findIndex(function (h) { return /year/i.test(h); });

    var db = {};
    var modelMapByBrand = {};

    for (var i = 1; i < rows.length; i++) {
      var r = rows[i];
      if (!r || !r[brandIdx] || !r[modelIdx]) continue;

      var brand = String(r[brandIdx]).trim();
      var modelRaw = String(r[modelIdx]).trim();
      var fallbackYearRaw = yearIdx >= 0 && r[yearIdx] != null ? String(r[yearIdx]).trim() : '';
      if (!brand || !modelRaw) continue;

      var parsed = parseModelAndYearRange(modelRaw, fallbackYearRaw);
      if (!parsed.model) continue;

      var submodels = [];
      var seenSub = {};
      var subStartCol = isWideSubmodelCsv ? 2 : (yearIdx >= 0 ? yearIdx + 1 : 2);
      for (var c = subStartCol; c < r.length; c++) {
        var sub = r[c] != null ? String(r[c]).trim() : '';
        if (sub && !seenSub[sub]) {
          seenSub[sub] = true;
          submodels.push(sub);
        }
      }

      if (!db[brand]) {
        db[brand] = [];
        modelMapByBrand[brand] = {};
      }

      var key = parsed.model.toLowerCase();
      var existing = modelMapByBrand[brand][key];
      if (existing) {
        existing.startYear = Math.min(existing.startYear, parsed.startYear);
        existing.endYear = Math.max(existing.endYear, parsed.endYear);
        existing.years = existing.startYear + '-' + existing.endYear;
        existing.rows.push({
          startYear: parsed.startYear,
          endYear: parsed.endYear,
          submodels: submodels
        });
      } else {
        var entry = {
          model: parsed.model,
          startYear: parsed.startYear,
          endYear: parsed.endYear,
          years: parsed.startYear + '-' + parsed.endYear,
          rows: [{
            startYear: parsed.startYear,
            endYear: parsed.endYear,
            submodels: submodels
          }]
        };
        modelMapByBrand[brand][key] = entry;
        db[brand].push(entry);
      }
    }

    var sortedBrands = Object.keys(db).sort(function (a, b) { return a.localeCompare(b); });
    var sortedDb = {};
    sortedBrands.forEach(function (b) {
      db[b].sort(function (m1, m2) { return m1.model.localeCompare(m2.model); });
      sortedDb[b] = db[b];
    });

    return sortedDb;
  }

  function getYearsForModelItem(item) {
    var yearSet = {};
    var rows = (item && Array.isArray(item.rows) && item.rows.length)
      ? item.rows
      : [{ startYear: item.startYear, endYear: item.endYear, submodels: item.submodels || item.variants || [] }];
    rows.forEach(function (row) {
      var s = parseInt(row.startYear, 10);
      var e = parseInt(row.endYear, 10);
      if (isNaN(s) || isNaN(e)) return;
      for (var y = s; y <= e; y++) {
        yearSet[y] = true;
      }
    });
    return Object.keys(yearSet).map(function (y) { return parseInt(y, 10); }).sort(function (a, b) { return b - a; });
  }

  function getSubmodelsForModelYear(item, year) {
    var yr = parseInt(year, 10);
    if (!item || isNaN(yr)) return [];
    var rows = (Array.isArray(item.rows) && item.rows.length)
      ? item.rows
      : [{ startYear: item.startYear, endYear: item.endYear, submodels: item.submodels || item.variants || [] }];
    var list = [];
    var seen = {};
    rows.forEach(function (row) {
      var s = parseInt(row.startYear, 10);
      var e = parseInt(row.endYear, 10);
      if (yr >= s && yr <= e && Array.isArray(row.submodels)) {
        row.submodels.forEach(function (sub) {
          if (sub && !seen[sub]) {
            seen[sub] = true;
            list.push(sub);
          }
        });
      }
    });
    return list;
  }

  function hashString(str) {
    var hash = 0;
    for (var i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return String(hash);
  }

  function loadDynamicVehicleData(force) {
    if (vehicleDataState.isLoading) return Promise.resolve(vehicleDataState.db);
    vehicleDataState.isLoading = true;

    var timestamp = Date.now();
    // Try CSV first
    return fetch('model_year_split.csv?t=' + timestamp, { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('CSV not found');
        return res.text().then(function (csvText) {
          var hash = hashString(csvText);
          if (!force && hash === vehicleDataState.lastContentHash && vehicleDataState.db) {
            return { unchanged: true, db: vehicleDataState.db };
          }
          var rows = parseCSV(csvText);
          var db = buildVehicleDatabaseFromRows(rows);
          return { type: 'csv', db: db, hash: hash };
        });
      })
      .catch(function () {
        // Fallback: try XLSX if XLSX library is loaded
        if (typeof XLSX !== 'undefined') {
          return fetch('model_year_split.xlsx?t=' + timestamp, { cache: 'no-store' })
            .then(function (res) {
              if (!res.ok) throw new Error('XLSX not found');
              return res.arrayBuffer().then(function (ab) {
                var wb = XLSX.read(ab, { type: 'array' });
                var firstSheet = wb.Sheets[wb.SheetNames[0]];
                var rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
                var hash = hashString(JSON.stringify(rows.slice(0, 50)));
                if (!force && hash === vehicleDataState.lastContentHash && vehicleDataState.db) {
                  return { unchanged: true, db: vehicleDataState.db };
                }
                var db = buildVehicleDatabaseFromRows(rows);
                return { type: 'xlsx', db: db, hash: hash };
              });
            });
        }
        throw new Error('No external source reachable');
      })
      .then(function (res) {
        if (res.unchanged) return res.db;
        if (res.db && Object.keys(res.db).length > 0) {
          vehicleDataState.db = res.db;
          vehicleDataState.sourceType = res.type;
          vehicleDataState.lastContentHash = res.hash;
          window.STOKES_VEHICLES = res.db;
          notifySubscribers(res.db, res.type);
          return res.db;
        }
        throw new Error('Parsed database was empty');
      })
      .catch(function (err) {
        if (window.STOKES_VEHICLES) {
          vehicleDataState.db = window.STOKES_VEHICLES;
          vehicleDataState.sourceType = 'embedded';
          notifySubscribers(vehicleDataState.db, 'embedded');
          return vehicleDataState.db;
        }
        return null;
      })
      .finally(function () {
        vehicleDataState.isLoading = false;
      });
  }

  function notifySubscribers(db, source) {
    vehicleDataState.subscribers.forEach(function (fn) {
      try { fn(db, source); } catch (e) { console.error(e); }
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('stokesVehiclesUpdated', { detail: { db: db, source: source } }));
    }
  }

  function onVehicleDataUpdate(fn) {
    if (typeof fn === 'function') {
      vehicleDataState.subscribers.push(fn);
      if (vehicleDataState.db) {
        fn(vehicleDataState.db, vehicleDataState.sourceType);
      } else if (typeof window !== 'undefined' && window.STOKES_VEHICLES) {
        fn(window.STOKES_VEHICLES, 'initial');
      }
    }
  }

  function getStokesVehicles() {
    if (vehicleDataState.db) return vehicleDataState.db;
    if (typeof window !== 'undefined' && window.STOKES_VEHICLES) {
      return window.STOKES_VEHICLES;
    }
    return null;
  }

  window.refreshVehicleData = function (force) {
    return loadDynamicVehicleData(force !== false).then(function (db) {
      if (db && typeof showToast === 'function') {
        var count = Object.keys(db).length;
        showToast('Vehicle filter refreshed from external ' + (vehicleDataState.sourceType || 'file').toUpperCase() + ' (' + count + ' brands)');
      }
      return db;
    });
  };

  // Auto-refresh when returning to tab or window focus
  if (typeof window !== 'undefined') {
    window.addEventListener('focus', function () { loadDynamicVehicleData(false); });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) loadDynamicVehicleData(false);
    });
    setInterval(function () { loadDynamicVehicleData(false); }, 15000);
  }

  function normalizeFitmentToken(val) {
    return String(val || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  async function fetchCompatiblePartsFromApi(make, model, year, submodel) {
    try {
      var res = await fetch('/api/parts?make=' + encodeURIComponent(make));
      if (!res.ok) return [];
      var data = await res.json();
      var rows = Array.isArray(data && data.parts) ? data.parts : [];
      var normModel = normalizeFitmentToken(model);
      var normSub = normalizeFitmentToken(submodel);
      var yr = parseInt(year, 10);

      var matched = rows.filter(function (p) {
        if (p.vehicle_make && String(p.vehicle_make).toLowerCase() !== String(make).toLowerCase()) {
          return false;
        }
        if (p.vehicle_model && normModel) {
          var partModel = normalizeFitmentToken(p.vehicle_model);
          if (normModel.indexOf(partModel) === -1 && partModel.indexOf(normModel) === -1) {
            var selTokens = normModel.split(' ').filter(Boolean);
            var partTokens = partModel.split(' ').filter(Boolean);
            var selInPart = selTokens.length > 0 && selTokens.every(function (t) { return partTokens.indexOf(t) !== -1; });
            var partInSel = partTokens.length > 0 && partTokens.every(function (t) { return selTokens.indexOf(t) !== -1; });
            if (!selInPart && !partInSel) {
              return false;
            }
          }
        }
        if (p.year_range && !isNaN(yr)) {
          var rangeMatch = String(p.year_range).match(/(\d{4})\s*[-–]\s*(\d{4})/);
          if (rangeMatch) {
            var start = parseInt(rangeMatch[1], 10);
            var end = parseInt(rangeMatch[2], 10);
            if (yr < start || yr > end) return false;
          }
        }
        if (normSub) {
          var partSub = normalizeFitmentToken(p.submodel || p.vehicle_submodel || p.engine || '');
          if (partSub && normSub.indexOf(partSub) === -1 && partSub.indexOf(normSub) === -1) {
            return false;
          }
        }
        return true;
      });

      return matched.map(function (p) {
        var qty = Number(p.stock_qty) || 0;
        return {
          sku: p.sku || '—',
          category: p.category || 'Spare Parts',
          partName: p.name || '',
          oem: p.oem_number || '—',
          status: qty > 0 ? ('In Stock (' + qty + ' units)') : 'Check Hub Availability'
        };
      });
    } catch (err) {
      return [];
    }
  }

  // --- Initialize Vehicle Compatibility Filter (vehicle-compatibility.html) ---
  function initVehicleFilter() {
    var makeSelect = document.getElementById('filter-make');
    var modelSelect = document.getElementById('filter-model');
    var yearSelect = document.getElementById('filter-year');
    var engineSelect = document.getElementById('filter-engine');
    var searchBtn = document.getElementById('filter-submit-btn');
    var resetBtn = document.getElementById('filter-reset-btn');
    var resultsContainer = document.getElementById('filter-results-output');

    if (!makeSelect || !modelSelect || !yearSelect || !engineSelect) {
      return;
    }

    var db = getStokesVehicles();
    var brands = db ? Object.keys(db).sort(function (a, b) { return a.localeCompare(b); }) : [];

    onVehicleDataUpdate(function (newDb) {
      if (!newDb) return;
      db = newDb;
      brands = Object.keys(newDb).sort(function (a, b) { return a.localeCompare(b); });
      var prev = makeSelect.value;
      makeSelect.innerHTML = '<option value="">Select Make</option>';
      brands.forEach(function (b) {
        var opt = document.createElement('option');
        opt.value = b;
        opt.textContent = b;
        if (b === prev) opt.selected = true;
        makeSelect.appendChild(opt);
      });
      if (!prev || !newDb[prev]) {
        resetFilter();
      }
    });

    function checkReady() {
      var isReady = Boolean(makeSelect.value && modelSelect.value && yearSelect.value);
      if (searchBtn) {
        searchBtn.disabled = !isReady;
      }
    }

    function getSelectedModelItem() {
      var selMake = makeSelect.value;
      var selModel = modelSelect.value;
      if (!selMake || !selModel || !db || !db[selMake]) return null;
      return db[selMake].find(function (m) { return m.model === selModel; }) || null;
    }

    function resetSubmodel() {
      engineSelect.innerHTML = '<option value="">Select Submodel (Optional)</option>';
      engineSelect.disabled = true;
      engineSelect.value = '';
    }

    function resetFilter() {
      makeSelect.innerHTML = '<option value="">Select Make</option>';
      brands.forEach(function (b) {
        var opt = document.createElement('option');
        opt.value = b;
        opt.textContent = b;
        makeSelect.appendChild(opt);
      });

      modelSelect.innerHTML = '<option value="">Select Model</option>';
      modelSelect.disabled = true;

      yearSelect.innerHTML = '<option value="">Select Model Year</option>';
      yearSelect.disabled = true;

      resetSubmodel();

      if (resultsContainer) {
        resultsContainer.innerHTML = '<div style="background:var(--light-grey); border:1px dashed var(--line); padding:32px; text-align:center; margin-top:28px; border-radius:2px;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C8102E" stroke-width="1.5" style="margin:0 auto 12px;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><h4 style="margin:0 0 8px;">Select Make, Model &amp; Year Above</h4><p style="margin:0; font-size:14px; max-width:480px; margin-inline:auto;">Choose your Make, Model, and Model Year (plus optional Submodel) to find matching Stokes parts, OEM reference numbers, and real-time inventory availability.</p></div>';
      }
      checkReady();
    }

    // Step 1: Make Change
    makeSelect.addEventListener('change', function () {
      var selMake = makeSelect.value;
      modelSelect.innerHTML = '<option value="">Select Model</option>';
      yearSelect.innerHTML = '<option value="">Select Model Year</option>';
      yearSelect.disabled = true;
      resetSubmodel();

      if (selMake && db && db[selMake]) {
        db[selMake].forEach(function (item) {
          var opt = document.createElement('option');
          opt.value = item.model;
          opt.textContent = item.model;
          modelSelect.appendChild(opt);
        });
        modelSelect.disabled = false;
      } else {
        modelSelect.disabled = true;
      }
      checkReady();
    });

    // Step 2: Model Change
    modelSelect.addEventListener('change', function () {
      yearSelect.innerHTML = '<option value="">Select Model Year</option>';
      resetSubmodel();

      var item = getSelectedModelItem();
      if (item) {
        var years = getYearsForModelItem(item);
        years.forEach(function (y) {
          var yOpt = document.createElement('option');
          yOpt.value = String(y);
          yOpt.textContent = String(y);
          yearSelect.appendChild(yOpt);
        });
        yearSelect.disabled = years.length === 0;
      } else {
        yearSelect.disabled = true;
      }
      checkReady();
    });

    // Step 3: Year Change
    yearSelect.addEventListener('change', function () {
      resetSubmodel();
      var item = getSelectedModelItem();
      var selYear = yearSelect.value;
      if (item && selYear) {
        var submodels = getSubmodelsForModelYear(item, selYear);
        submodels.forEach(function (sub) {
          var sOpt = document.createElement('option');
          sOpt.value = sub;
          sOpt.textContent = sub;
          engineSelect.appendChild(sOpt);
        });
        engineSelect.disabled = false;
      }
      checkReady();
    });

    // Step 4: Submodel Change (optional)
    engineSelect.addEventListener('change', checkReady);

    if (resetBtn) {
      resetBtn.addEventListener('click', resetFilter);
    }

    if (searchBtn) {
      searchBtn.addEventListener('click', function () {
        var selMake = makeSelect.value;
        var selModel = modelSelect.value;
        var selYear = yearSelect.value;
        var selSubmodel = engineSelect.value || '';

        if (!selMake || !selModel || !selYear) return;

        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (resultsContainer) {
          resultsContainer.innerHTML = '<div class="vf-skeleton-box" aria-busy="true" aria-label="Loading compatible parts"><div class="vf-skeleton-line lg"></div><div class="vf-skeleton-line md"></div><div class="vf-skeleton-line sm"></div><div class="vf-skeleton-line lg"></div></div>';
          resultsContainer.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }

        fetchCompatiblePartsFromApi(selMake, selModel, selYear, selSubmodel).then(function (parts) {
          renderFilterResults(selMake, selModel, selYear, selSubmodel, parts, resultsContainer);
          if (window.StokesI18n && window.StokesI18n.reapply) {
            window.StokesI18n.reapply();
          }
        });
      });
    }

    resetFilter();
    loadDynamicVehicleData(false);
  }

  function renderFilterResults(make, model, year, submodel, parts, container) {
    if (!container) return;

    var hasParts = Array.isArray(parts) && parts.length > 0;
    var submodelLabel = submodel ? submodel : 'All Submodels';
    var badgeStyle = hasParts
      ? 'font-size:13px; padding:8px 16px; font-weight:700; background:#ecfdf5; color:#059669; border:1px solid #a7f3d0; border-radius:3px;'
      : 'font-size:13px; padding:8px 16px; font-weight:700; background:#fef3c7; color:#92400e; border:1px solid #fde68a; border-radius:3px;';
    var badgeText = hasParts ? (parts.length + ' Verified Part References') : '0 Matching Parts';

    var html = '<div style="background:#ffffff; border:1px solid #e5e7eb; border-top:4px solid #C8102E; padding:28px; margin-top:28px; box-shadow:0 12px 30px rgba(0,0,0,0.06); border-radius:4px;">';
    html += '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; margin-bottom:20px; padding-bottom:16px; border-bottom:1px solid #e5e7eb;">';
    html += '<div>';
    html += '<span style="display:inline-block; font-size:11px; font-weight:800; color:#C8102E; text-transform:uppercase; letter-spacing:1.5px; background:rgba(200,16,46,0.08); padding:4px 10px; border-radius:2px; border:1px solid rgba(200,16,46,0.2);">Stokes Direct OEM Fitment</span>';
    html += '<h3 style="margin:8px 0 4px; font-size:24px; font-weight:800; color:#111827; letter-spacing:-0.01em;">Compatible Parts for ' + make + ' ' + model + '</h3>';
    html += '<p style="margin:0; font-size:14.5px; color:#4B5563;">Model Year: <strong style="color:#111827;">' + year + '</strong> &nbsp;|&nbsp; Submodel: <strong style="color:#C8102E;">' + submodelLabel + '</strong> &nbsp;|&nbsp; OEM-Spec Dimensional Reference</p>';
    html += '</div>';
    html += '<span class="status-badge" style="' + badgeStyle + '">' + badgeText + '</span>';
    html += '</div>';

    if (hasParts) {
      html += '<div class="table-responsive">';
      html += '<table class="tech-table" style="width:100%; border-collapse:collapse;">';
      html += '<thead><tr style="background:#f8f9fa; border-bottom:2px solid #e5e7eb;">';
      html += '<th style="padding:12px 14px; text-align:left; font-size:12px; font-weight:700; color:#111827; text-transform:uppercase; letter-spacing:.05em;">Stokes SKU</th>';
      html += '<th style="padding:12px 14px; text-align:left; font-size:12px; font-weight:700; color:#111827; text-transform:uppercase; letter-spacing:.05em;">Category</th>';
      html += '<th style="padding:12px 14px; text-align:left; font-size:12px; font-weight:700; color:#111827; text-transform:uppercase; letter-spacing:.05em;">Description & Specification</th>';
      html += '<th style="padding:12px 14px; text-align:left; font-size:12px; font-weight:700; color:#111827; text-transform:uppercase; letter-spacing:.05em;">OEM Cross Ref</th>';
      html += '<th style="padding:12px 14px; text-align:left; font-size:12px; font-weight:700; color:#111827; text-transform:uppercase; letter-spacing:.05em;">Stock & Availability</th>';
      html += '<th style="padding:12px 14px; text-align:center; font-size:12px; font-weight:700; color:#111827; text-transform:uppercase; letter-spacing:.05em;">Action</th>';
      html += '</tr></thead>';
      html += '<tbody>';

      parts.forEach(function (part) {
        var pageLink = getCategoryLink(part.category);
        html += '<tr style="border-bottom:1px solid #e5e7eb; transition:background .15s ease;">';
        html += '<td style="padding:14px; font-weight:700; color:#111827;"><span class="status-badge status-oem" style="font-size:12px; background:#f3f4f6; padding:4px 8px; border-radius:2px; font-family:monospace;">' + part.sku + '</span></td>';
        html += '<td style="padding:14px; font-weight:700; color:#C8102E; font-size:13.5px;">' + part.category + '</td>';
        html += '<td style="padding:14px; font-weight:600; color:#111827; font-size:13.5px; line-height:1.4;">' + part.partName + '<br><span style="font-size:12px; color:#6b7280; font-weight:normal;">3-Year / 100,000 km Warranty · ISO 9001:2015</span></td>';
        html += '<td style="padding:14px;"><code style="background:#f3f4f6; padding:4px 8px; font-size:13px; font-weight:700; color:#111827; border-radius:2px; border:1px solid #e5e7eb;">' + part.oem + '</code></td>';
        html += '<td style="padding:14px;"><span class="status-badge status-available" style="background:#ecfdf5; color:#059669; font-weight:600; font-size:12px; padding:4px 8px; border-radius:2px; display:inline-flex; align-items:center; gap:4px;">● ' + part.status + '</span></td>';
        html += '<td style="padding:14px; text-align:center;"><a href="' + pageLink + '" class="btn btn-primary" style="padding:8px 14px; font-size:12px; font-weight:700; border-radius:3px; text-decoration:none; display:inline-block;">View Product Range →</a></td>';
        html += '</tr>';
      });

      html += '</tbody></table></div>';
    } else {
      html += '<div class="vf-empty-state" style="background:#f9fafb; border:1px dashed #d1d5db; border-radius:4px; padding:32px 20px; text-align:center;">';
      html += '<h4 style="margin:0 0 8px; font-size:18px; color:#111827;">No Matching Parts Found in Current Catalog</h4>';
      html += '<p style="margin:0 auto 14px; max-width:540px; font-size:14px; color:#4B5563;">We did not find stocked parts matching <strong>' + make + ' ' + model + ' (' + year + (submodel ? ' · ' + submodel : '') + ')</strong>. Contact our engineering desk for 2-hour VIN cross-referencing and OE sourcing.</p>';
      html += '<a href="contact-form.html" class="btn btn-primary" style="font-size:13px; padding:9px 18px;">Request VIN Fitment Check ↗</a>';
      html += '</div>';
    }

    html += '<div style="margin-top:24px; padding-top:18px; border-top:1px solid #e5e7eb; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">';
    html += '<span style="font-size:13px; color:#6b7280; font-weight:500;">All Stokes components comply with European Block Exemption Regulation (BER 461/2010).</span>';
    html += '<div style="display:flex; gap:10px;">';
    html += '<a href="part-availability.html" class="btn btn-outline-dark" style="font-size:13px; padding:8px 16px;">Check Warehouse Stock ↗</a>';
    html += '<a href="contact-form.html" class="btn btn-primary" style="font-size:13px; padding:8px 16px;">Request Custom Quote ↗</a>';
    html += '</div></div></div>';

    container.innerHTML = html;
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function getCategoryLink(category) {
    if (category.indexOf('Filter') !== -1) return 'filters.html';
    if (category.indexOf('Brake') !== -1) return 'brakes.html';
    if (category.indexOf('Steering') !== -1 || category.indexOf('Suspension') !== -1) return 'steering-suspension.html';
    if (category.indexOf('Ball Joint') !== -1 || category.indexOf('Tie Rod') !== -1) return 'ball-joints-tie-rod-ends.html';
    if (category.indexOf('Engine') !== -1) return 'engine-components.html';
    return 'part-availability.html';
  }

  // --- Contact Form UX & Backend Submission ---
  function initContactForm() {
    var contactForm = document.getElementById('stokes-contact-form');
    var formMsg = document.getElementById('contact-form-message');
    if (!contactForm) return;

    var countrySelect = document.getElementById('cf-country');
    var countryOtherWrap = document.getElementById('cf-country-other-wrap');
    var countryOtherInput = document.getElementById('cf-country-other');
    var typeSelect = document.getElementById('cf-type');
    var typeOtherWrap = document.getElementById('cf-type-other-wrap');
    var typeOtherInput = document.getElementById('cf-type-other');

    function syncOtherField(selectEl, wrapEl, inputEl) {
      if (!selectEl || !wrapEl || !inputEl) return;
      var isOther = selectEl.value === 'Other';
      wrapEl.style.display = isOther ? 'block' : 'none';
      inputEl.required = isOther;
      if (!isOther) inputEl.value = '';
    }

    if (countrySelect) {
      syncOtherField(countrySelect, countryOtherWrap, countryOtherInput);
      countrySelect.addEventListener('change', function () {
        syncOtherField(countrySelect, countryOtherWrap, countryOtherInput);
      });
    }
    if (typeSelect) {
      syncOtherField(typeSelect, typeOtherWrap, typeOtherInput);
      typeSelect.addEventListener('change', function () {
        syncOtherField(typeSelect, typeOtherWrap, typeOtherInput);
      });
    }

    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-name').value.trim();
      var email = document.getElementById('cf-email').value.trim();
      var company = document.getElementById('cf-company') ? document.getElementById('cf-company').value.trim() : '';
      var country = countrySelect ? countrySelect.value : '';
      if (country === 'Other' && countryOtherInput && countryOtherInput.value.trim()) {
        country = countryOtherInput.value.trim();
      }
      var inquiryType = typeSelect ? typeSelect.value : 'Inquiry';
      if (inquiryType === 'Other' && typeOtherInput && typeOtherInput.value.trim()) {
        inquiryType = typeOtherInput.value.trim();
      }
      var msgEl = document.getElementById('cf-msg') || document.getElementById('cf-message');
      var rawMessage = msgEl ? msgEl.value.trim() : '';
      var message = country ? ('[Market: ' + country + '] ' + rawMessage) : rawMessage;

      if (!name || !email) {
        if (formMsg) {
          formMsg.style.display = 'block';
          formMsg.style.background = '#FFEBEE';
          formMsg.style.color = '#C8102E';
          formMsg.style.border = '1px solid #FFCDD2';
          formMsg.innerHTML = '<strong>Error:</strong> Please fill in all required fields (Name and Email).';
        }
        return;
      }

      try {
        var res = await fetch('/api/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name,
            email: email,
            company: company,
            inquiry_type: inquiryType,
            message: message
          })
        });
        if (!res.ok) throw new Error('Failed to submit inquiry');
        if (formMsg) {
          formMsg.style.display = 'block';
          formMsg.style.background = '#E8F5E9';
          formMsg.style.color = '#2E7D32';
          formMsg.style.border = '1px solid #C8E6C9';
          formMsg.innerHTML = '<strong>Vielen Dank!</strong> Thank you ' + name + '. Your ' + inquiryType + ' has been saved and received by Stokes. Our technical sales dispatch team will contact you at ' + email + ' within 2 business hours.';
        }
        contactForm.reset();
        syncOtherField(countrySelect, countryOtherWrap, countryOtherInput);
        syncOtherField(typeSelect, typeOtherWrap, typeOtherInput);
      } catch (err) {
        if (formMsg) {
          formMsg.style.display = 'block';
          formMsg.style.background = '#FFEBEE';
          formMsg.style.color = '#C8102E';
          formMsg.style.border = '1px solid #FFCDD2';
          formMsg.innerHTML = '<strong>Error:</strong> Could not send inquiry right now. Please try again.';
        }
      }
    });
  }

  // --- Newsletter Forms (Connected to Backend) ---
  function initNewsletterForms() {
    var newsForms = document.querySelectorAll('.newsletter-form');
    newsForms.forEach(function (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        if (input && input.value) {
          var lang = window.StokesI18n ? window.StokesI18n.getSavedLanguage() : 'EN';
          try {
            var res = await fetch('/api/newsletter', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email: input.value.trim(), language: lang })
            });
            if (!res.ok) throw new Error('Subscription failed');
            showToast('Thank you for subscribing to Stokes Technical Bulletin & Catalogue Updates!');
            input.value = '';
          } catch (err) {
            showToast('Unable to subscribe right now. Please try again.');
          }
        }
      });
    });
  }

  // --- Hero 4-Step Vehicle Filter Box (Right Side of Hero) ---
  function initHeroVehicleFilter() {
    var form = document.getElementById('hero-quick-filter');
    var makeSel = document.getElementById('hf-make');
    var modelSel = document.getElementById('hf-model');
    var yearSel = document.getElementById('hf-year');
    var engineSel = document.getElementById('hf-engine');
    var submitBtn = document.getElementById('btn-hero-search');

    var rowMake = document.getElementById('step-row-make');
    var rowModel = document.getElementById('step-row-model');
    var rowYear = document.getElementById('step-row-year');
    var rowEngine = document.getElementById('step-row-engine');

    if (!form || !makeSel || !modelSel || !yearSel || !engineSel) return;

    var currentDb = null;

    function setRowActive(row, isActive) {
      if (!row) return;
      var badge = row.querySelector('.step-badge');
      if (isActive) {
        row.classList.add('active');
        if (badge) badge.classList.add('step-active');
      } else {
        row.classList.remove('active');
        if (badge) badge.classList.remove('step-active');
      }
    }

    function updateSubmitState() {
      if (!submitBtn) return;
      submitBtn.disabled = !(makeSel.value && modelSel.value && yearSel.value);
    }

    function getSelectedModelItem() {
      var make = makeSel.value;
      var model = modelSel.value;
      if (!make || !model || !currentDb || !currentDb[make]) return null;
      return currentDb[make].find(function (m) { return m.model === model; }) || null;
    }

    function resetModel() {
      modelSel.innerHTML = '<option value="" disabled selected>Select model</option>';
      modelSel.disabled = true;
      setRowActive(rowModel, false);
      resetYear();
    }

    function resetYear() {
      yearSel.innerHTML = '<option value="" disabled selected>Select model year</option>';
      yearSel.disabled = true;
      setRowActive(rowYear, false);
      resetSubmodel();
    }

    function resetSubmodel() {
      engineSel.innerHTML = '<option value="" selected>Select submodel (optional)</option>';
      engineSel.disabled = true;
      engineSel.value = '';
      setRowActive(rowEngine, false);
      updateSubmitState();
    }

    function populateMakes(db) {
      if (!db) return;
      currentDb = db;
      var previousMake = makeSel.value;
      var brands = Object.keys(db).sort(function (a, b) { return a.localeCompare(b); });

      makeSel.innerHTML = '<option value="" disabled ' + (!previousMake ? 'selected' : '') + '>Select make</option>';
      brands.forEach(function (b) {
        var opt = document.createElement('option');
        opt.value = b;
        opt.textContent = b;
        if (b === previousMake) opt.selected = true;
        makeSel.appendChild(opt);
      });

      if (previousMake && db[previousMake]) {
        populateModels(previousMake, modelSel.value);
      } else {
        resetModel();
      }
    }

    function populateModels(make, selectedModel) {
      resetModel();
      if (!make || !currentDb || !currentDb[make]) {
        updateSubmitState();
        return;
      }

      var models = currentDb[make];
      modelSel.innerHTML = '<option value="" disabled ' + (!selectedModel ? 'selected' : '') + '>Select model</option>';
      models.forEach(function (m) {
        var opt = document.createElement('option');
        opt.value = m.model;
        opt.textContent = m.model;
        if (m.model === selectedModel) opt.selected = true;
        modelSel.appendChild(opt);
      });

      modelSel.disabled = false;
      setRowActive(rowModel, true);

      if (selectedModel) {
        populateYears();
      } else {
        updateSubmitState();
      }
    }

    function populateYears() {
      resetYear();
      var item = getSelectedModelItem();
      if (!item) {
        updateSubmitState();
        return;
      }

      var years = getYearsForModelItem(item).sort(function (a, b) { return a - b; });
      yearSel.innerHTML = '<option value="" disabled selected>Select model year</option>';
      years.forEach(function (y) {
        var opt = document.createElement('option');
        opt.value = String(y);
        opt.textContent = String(y);
        yearSel.appendChild(opt);
      });

      yearSel.disabled = years.length === 0;
      setRowActive(rowYear, years.length > 0);
      updateSubmitState();
    }

    function populateSubmodels() {
      resetSubmodel();
      var item = getSelectedModelItem();
      var selYear = yearSel.value;
      if (!item || !selYear) {
        updateSubmitState();
        return;
      }

      var submodels = getSubmodelsForModelYear(item, selYear);
      engineSel.innerHTML = '<option value="" selected>Select submodel (optional)</option>';
      submodels.forEach(function (sub) {
        var opt = document.createElement('option');
        opt.value = sub;
        opt.textContent = sub;
        engineSel.appendChild(opt);
      });

      engineSel.disabled = false;
      setRowActive(rowEngine, true);
      updateSubmitState();
    }

    function getOrCreateHeroResultsContainer() {
      var el = document.getElementById('hero-results-output');
      if (el) return el;
      var heroSection = document.querySelector('.hero-wrapper');
      if (!heroSection || !heroSection.parentNode) return null;
      el = document.createElement('section');
      el.id = 'hero-results-output';
      el.className = 'hero-results-section container';
      el.setAttribute('aria-live', 'polite');
      heroSection.parentNode.insertBefore(el, heroSection.nextSibling);
      return el;
    }

    // Step 1: Make selection
    makeSel.addEventListener('change', function () {
      populateModels(makeSel.value, null);
    });

    // Step 2: Model selection
    modelSel.addEventListener('change', function () {
      populateYears();
    });

    // Step 3: Model Year selection
    yearSel.addEventListener('change', function () {
      populateSubmodels();
    });

    // Step 4: Submodel selection (optional)
    engineSel.addEventListener('change', function () {
      setRowActive(rowEngine, Boolean(yearSel.value));
      updateSubmitState();
    });

    // Form submission & real fitment lookup
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var make = makeSel.value;
      var model = modelSel.value;
      var year = yearSel.value;
      var submodel = engineSel.value || '';

      if (!make) {
        showToast('Please select Make (Step 1)');
        makeSel.focus();
        return;
      }
      if (!model) {
        showToast('Please select Model (Step 2)');
        modelSel.focus();
        return;
      }
      if (!year) {
        showToast('Please select Model Year (Step 3)');
        yearSel.focus();
        return;
      }

      var resultsContainer = getOrCreateHeroResultsContainer();
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (resultsContainer) {
        resultsContainer.style.display = 'block';
        resultsContainer.innerHTML = '<div class="vf-skeleton-box" aria-busy="true" aria-label="Loading compatible parts"><div class="vf-skeleton-line lg"></div><div class="vf-skeleton-line md"></div><div class="vf-skeleton-line sm"></div><div class="vf-skeleton-line lg"></div></div>';
        resultsContainer.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }

      fetchCompatiblePartsFromApi(make, model, year, submodel).then(function (parts) {
        if (resultsContainer) {
          renderFilterResults(make, model, year, submodel, parts, resultsContainer);
        }
        var summary = make + ' ' + model + ' (' + year + (submodel ? ' · ' + submodel : '') + ')';
        showToast(parts.length > 0
          ? ('Found ' + parts.length + ' compatible parts for ' + summary)
          : ('No catalog parts matched ' + summary));
        if (window.StokesI18n && window.StokesI18n.reapply) {
          window.StokesI18n.reapply();
        }
      });
    });

    makeSel.disabled = true;
    resetModel();
    fetch('vehicle-fitment-data.json')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Vehicle data request failed with status ' + response.status);
        }
        return response.json();
      })
      .then(function (db) {
        if (!db || typeof db !== 'object' || Array.isArray(db) || !Object.keys(db).length) {
          throw new Error('Vehicle data file is empty or has an invalid format');
        }
        currentDb = db;
        makeSel.disabled = false;
        populateMakes(db);
      })
      .catch(function (err) {
        console.error('Unable to load vehicle fitment data from vehicle-fitment-data.json:', err);
        showToast('Unable to load vehicle options. Please refresh the page and try again.');
      });
  }

  // --- Premium Technical Excellence Section (Netflix-Inspired Gear Video) ---
  function initTechnicalExcellenceSection() {
    var techVideo = document.querySelector('.gear-center-video');
    if (!techVideo) return;

    techVideo.muted = true;
    techVideo.playsInline = true;
    techVideo.loop = true;

    var playPromise = techVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(function () {
        // Autoplay policy prevented playback, play on first user interaction
        function enablePlayback() {
          techVideo.play().catch(function () {});
          window.removeEventListener('click', enablePlayback);
          window.removeEventListener('touchstart', enablePlayback);
          window.removeEventListener('scroll', enablePlayback);
        }
        window.addEventListener('click', enablePlayback, { once: true });
        window.addEventListener('touchstart', enablePlayback, { once: true });
        window.addEventListener('scroll', enablePlayback, { once: true });
      });
    }
  }

  // --- Technical Video & Testing Hub Filter Engine ---
  function initVideoHub() {
    var makeSelect = document.getElementById('v-filter-make');
    var modelSelect = document.getElementById('v-filter-model');
    var engineSelect = document.getElementById('v-filter-engine');
    var yearSelect = document.getElementById('v-filter-year');
    var catSelect = document.getElementById('v-filter-category');
    var searchInput = document.getElementById('v-filter-search');
    var resetBtn = document.getElementById('video-filter-reset');
    var resetEmptyBtn = document.getElementById('btn-reset-empty-filters');
    var countDisplay = document.getElementById('video-count');
    var playlistCount = document.getElementById('playlist-count');
    var noVideosBox = document.getElementById('no-videos-box');
    var activeTagsContainer = document.getElementById('active-tags-container');
    var activeTagsList = document.getElementById('active-tags-list');
    var videoCards = document.querySelectorAll('.video-item-card');

    var cinemaVideo = document.getElementById('cinema-video');
    var cinemaPlayBtn = document.getElementById('cinema-play-btn');
    var cinemaMuteBtn = document.getElementById('cinema-mute-btn');
    var cinemaFullscreenBtn = document.getElementById('cinema-fullscreen-btn');
    var speedBtns = document.querySelectorAll('.cinema-speed-selector .speed-btn');

    var cinemaChipCat = document.getElementById('cinema-chip-cat');
    var cinemaChipMake = document.getElementById('cinema-chip-make');
    var cinemaChipModel = document.getElementById('cinema-chip-model');
    var cinemaChipEngine = document.getElementById('cinema-chip-engine');
    var cinemaChipYear = document.getElementById('cinema-chip-year');
    var cinemaTitle = document.getElementById('cinema-title');
    var cinemaDesc = document.getElementById('cinema-desc');

    var telemPressure = document.getElementById('telem-pressure');
    var telemCycles = document.getElementById('telem-cycles');
    var telemVelocity = document.getElementById('telem-velocity');
    var telemTolerance = document.getElementById('telem-tolerance');

    function applyFilters() {
      var selMake = makeSelect ? makeSelect.value : 'all';
      var selModel = modelSelect ? modelSelect.value : 'all';
      var selEngine = engineSelect ? engineSelect.value : 'all';
      var selYear = yearSelect ? yearSelect.value : 'all';
      var selCat = catSelect ? catSelect.value : 'all';
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';

      var visibleCards = [];
      var activeFilters = [];

      if (selMake !== 'all') activeFilters.push({ type: 'make', label: 'Make: ' + makeSelect.options[makeSelect.selectedIndex].text });
      if (selModel !== 'all') activeFilters.push({ type: 'model', label: 'Model: ' + modelSelect.options[modelSelect.selectedIndex].text });
      if (selEngine !== 'all') activeFilters.push({ type: 'engine', label: 'Engine: ' + engineSelect.options[engineSelect.selectedIndex].text });
      if (selYear !== 'all') activeFilters.push({ type: 'year', label: 'Year: ' + yearSelect.options[yearSelect.selectedIndex].text });
      if (selCat !== 'all') activeFilters.push({ type: 'cat', label: 'Category: ' + catSelect.options[catSelect.selectedIndex].text });
      if (query) activeFilters.push({ type: 'query', label: '"' + query + '"' });

      updateDot('dot-make', selMake !== 'all');
      updateDot('dot-model', selModel !== 'all');
      updateDot('dot-engine', selEngine !== 'all');
      updateDot('dot-year', selYear !== 'all');
      updateDot('dot-category', selCat !== 'all');

      videoCards.forEach(function (card) {
        var cardMake = (card.getAttribute('data-make') || '').toLowerCase();
        var cardModel = (card.getAttribute('data-model') || '').toLowerCase();
        var cardEngine = (card.getAttribute('data-engine') || '').toLowerCase();
        var cardYear = (card.getAttribute('data-year') || '').toLowerCase();
        var cardCat = (card.getAttribute('data-category') || '').toLowerCase();
        var textContent = card.textContent.toLowerCase();

        var matchMake = (selMake === 'all') || cardMake.indexOf(selMake) !== -1;
        var matchModel = (selModel === 'all') || cardModel.indexOf(selModel) !== -1;
        var matchEngine = (selEngine === 'all') || cardEngine.indexOf(selEngine) !== -1;
        var matchYear = (selYear === 'all') || cardYear.indexOf(selYear) !== -1;
        var matchCat = (selCat === 'all') || cardCat === selCat;
        var matchQuery = !query || textContent.indexOf(query) !== -1;

        if (matchMake && matchModel && matchEngine && matchYear && matchCat && matchQuery) {
          card.style.display = 'flex';
          visibleCards.push(card);
        } else {
          card.style.display = 'none';
        }
      });

      var count = visibleCards.length;
      if (countDisplay) {
        countDisplay.textContent = 'Showing ' + count + ' of ' + videoCards.length + ' Laboratory Videos';
      }
      if (playlistCount) {
        playlistCount.textContent = count;
      }

      if (noVideosBox) {
        noVideosBox.style.display = count === 0 ? 'block' : 'none';
      }

      renderActiveChips(activeFilters);

      var activeCard = document.querySelector('.video-item-card.active');
      if (activeCard && activeCard.style.display === 'none' && visibleCards.length > 0) {
        setActiveVideo(visibleCards[0], false);
      }
    }

    function updateDot(id, isActive) {
      var dot = document.getElementById(id);
      if (dot) {
        if (isActive) dot.classList.add('visible');
        else dot.classList.remove('visible');
      }
    }

    function renderActiveChips(filters) {
      if (!activeTagsContainer || !activeTagsList) return;
      if (!filters.length) {
        activeTagsContainer.style.display = 'none';
        activeTagsList.innerHTML = '';
        return;
      }
      activeTagsContainer.style.display = 'block';
      activeTagsList.innerHTML = '';
      filters.forEach(function (f) {
        var chip = document.createElement('span');
        chip.className = 'active-tag-chip';
        chip.innerHTML = f.label + ' <button type="button" aria-label="Remove filter">✕</button>';
        chip.querySelector('button').addEventListener('click', function () {
          if (f.type === 'make' && makeSelect) makeSelect.value = 'all';
          if (f.type === 'model' && modelSelect) modelSelect.value = 'all';
          if (f.type === 'engine' && engineSelect) engineSelect.value = 'all';
          if (f.type === 'year' && yearSelect) yearSelect.value = 'all';
          if (f.type === 'cat' && catSelect) catSelect.value = 'all';
          if (f.type === 'query' && searchInput) searchInput.value = '';
          applyFilters();
        });
        activeTagsList.appendChild(chip);
      });
    }

    function resetAllFilters() {
      if (makeSelect) makeSelect.value = 'all';
      if (modelSelect) modelSelect.value = 'all';
      if (engineSelect) engineSelect.value = 'all';
      if (yearSelect) yearSelect.value = 'all';
      if (catSelect) catSelect.value = 'all';
      if (searchInput) searchInput.value = '';
      applyFilters();
      showToast('Video filters reset to show all laboratory footage');
    }

    function setActiveVideo(card, autoPlay) {
      videoCards.forEach(function (c) {
        c.classList.remove('active');
        var eq = c.querySelector('.equalizer-anim');
        if (eq) eq.remove();
        var playLabel = c.querySelector('.video-play-label');
        if (!playLabel) {
          var specs = c.querySelector('.video-card-specs');
          if (specs) {
            var span = document.createElement('span');
            span.className = 'video-play-label';
            span.textContent = 'Play Test ↗';
            specs.appendChild(span);
          }
        }
      });

      card.classList.add('active');

      var specs = card.querySelector('.video-card-specs');
      var existingLabel = specs ? specs.querySelector('.video-play-label') : null;
      if (existingLabel) existingLabel.remove();
      if (specs && !specs.querySelector('.equalizer-anim')) {
        var eq = document.createElement('div');
        eq.className = 'equalizer-anim';
        eq.title = 'Playing in Cinema';
        eq.innerHTML = '<span class="equalizer-bar"></span><span class="equalizer-bar"></span><span class="equalizer-bar"></span><span class="equalizer-bar"></span>';
        specs.appendChild(eq);
      }

      var src = card.getAttribute('data-src');
      var title = card.getAttribute('data-title');
      var desc = card.getAttribute('data-desc');
      var cat = card.getAttribute('data-catlabel');
      var make = card.getAttribute('data-makelabel');
      var model = card.getAttribute('data-modellabel');
      var engine = card.getAttribute('data-enginelabel');
      var year = card.getAttribute('data-yearlabel');

      var pressure = card.getAttribute('data-pressure');
      var cycles = card.getAttribute('data-cycles');
      var velocity = card.getAttribute('data-velocity');
      var tolerance = card.getAttribute('data-tolerance');

      if (cinemaTitle) cinemaTitle.textContent = title;
      if (cinemaDesc) cinemaDesc.textContent = desc;
      if (cinemaChipCat) cinemaChipCat.textContent = cat;
      if (cinemaChipMake) cinemaChipMake.textContent = make;
      if (cinemaChipModel) cinemaChipModel.textContent = model;
      if (cinemaChipEngine) cinemaChipEngine.textContent = engine;
      if (cinemaChipYear) cinemaChipYear.textContent = year;

      if (telemPressure) telemPressure.textContent = pressure;
      if (telemCycles) telemCycles.textContent = cycles;
      if (telemVelocity) telemVelocity.textContent = velocity;
      if (telemTolerance) telemTolerance.innerHTML = tolerance;

      if (cinemaVideo && src) {
        var sourceElem = cinemaVideo.querySelector('source');
        if (sourceElem) {
          sourceElem.src = src;
        } else {
          cinemaVideo.src = src;
        }
        cinemaVideo.load();
        if (autoPlay !== false) {
          cinemaVideo.play().catch(function () {});
          if (cinemaPlayBtn) cinemaPlayBtn.textContent = '⏸';
        }
      }
    }

    if (makeSelect) makeSelect.addEventListener('change', applyFilters);
    if (modelSelect) modelSelect.addEventListener('change', applyFilters);
    if (engineSelect) engineSelect.addEventListener('change', applyFilters);
    if (yearSelect) yearSelect.addEventListener('change', applyFilters);
    if (catSelect) catSelect.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    if (resetEmptyBtn) resetEmptyBtn.addEventListener('click', resetAllFilters);

    videoCards.forEach(function (card) {
      card.addEventListener('click', function () {
        setActiveVideo(card, true);
        var cinemaCard = document.getElementById('cinema-player-card');
        if (cinemaCard && window.innerWidth < 900) {
          cinemaCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });

      var thumbVideo = card.querySelector('.video-thumb-wrap video');
      if (thumbVideo) {
        card.addEventListener('mouseenter', function () {
          thumbVideo.play().catch(function () {});
        });
        card.addEventListener('mouseleave', function () {
          thumbVideo.pause();
          thumbVideo.currentTime = 0;
        });
      }
    });

    if (cinemaPlayBtn && cinemaVideo) {
      cinemaPlayBtn.addEventListener('click', function () {
        if (cinemaVideo.paused) {
          cinemaVideo.play();
          cinemaPlayBtn.textContent = '⏸';
        } else {
          cinemaVideo.pause();
          cinemaPlayBtn.textContent = '▶';
        }
      });
      cinemaVideo.addEventListener('play', function () { cinemaPlayBtn.textContent = '⏸'; });
      cinemaVideo.addEventListener('pause', function () { cinemaPlayBtn.textContent = '▶'; });
    }

    if (cinemaMuteBtn && cinemaVideo) {
      cinemaMuteBtn.addEventListener('click', function () {
        cinemaVideo.muted = !cinemaVideo.muted;
        cinemaMuteBtn.textContent = cinemaVideo.muted ? '🔇' : '🔊';
      });
    }

    speedBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var spd = parseFloat(btn.getAttribute('data-speed')) || 1;
        if (cinemaVideo) cinemaVideo.playbackRate = spd;
        speedBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      });
    });

    if (cinemaFullscreenBtn && cinemaVideo) {
      cinemaFullscreenBtn.addEventListener('click', function () {
        if (cinemaVideo.requestFullscreen) {
          cinemaVideo.requestFullscreen();
        } else if (cinemaVideo.webkitRequestFullscreen) {
          cinemaVideo.webkitRequestFullscreen();
        }
      });
    }
  }

  // --- Technical Specifications Interactive Modal for Part Cards ---
  var PART_SPECS_DATA = {
    "steering-suspension": {
      title: "Steering & Suspension Components",
      badge: "Chassis Dynamics",
      image: "images/02_Steering_and_Suspension.webp",
      desc: "Stokes steering linkages and forged suspension track control arms undergo induction heat treatment, high-cycle multi-axis fatigue analysis, and robotic CMM laser metrology. Meets and exceeds OEM tensile pull-out thresholds.",
      specs: [
        { label: "Material Composition", value: "High-grade 40Cr Forged Alloy Steel / 6082-T6 Aluminum" },
        { label: "Surface Treatment", value: "Anti-corrosion Cataphoretic E-Coating (1000h Salt Spray Test)" },
        { label: "Ball Pin Hardness", value: "Induction Hardened 58–62 HRC; Core 28–34 HRC" },
        { label: "Pull-out Resistance", value: "≥ 45 kN Axial Force (TÜV Rheinland Certified)" },
        { label: "Dust Boot Material", value: "Chloroprene Elastomer (-45°C to +130°C temperature envelope)" },
        { label: "Quality Certification", value: "ISO 9001:2015, IATF 16949:2016, ECE Compliance" }
      ],
      oemRefs: ["Mercedes A 212 330 29 11", "BMW 31 12 6 855 741", "Audi 8W0 407 151 D", "Porsche 95B 407 151"],
      platforms: "Mercedes-Benz E/S-Class · BMW 3/5/7 Series · Audi A4/A6/Q7 · Porsche Macan/Cayenne"
    },
    "shock-absorbers": {
      title: "Nitrogen Gas-Charged Shock Absorbers",
      badge: "Damping Systems",
      desc: "Twin-tube and monotube pressurized hydraulic shock absorbers engineered with multi-stage velocity-sensitive deflection disc valves, providing millisecond rebound control across cobblestone and high-speed autobahn conditions.",
      specs: [
        { label: "Damping Type", value: "Twin-Tube Nitrogen Gas Pressurized (Low Pressure 4–6 Bar)" },
        { label: "Piston Rod Finish", value: "Induction Hardened Micro-Polished Hard Chrome (Ra ≤ 0.05 µm)" },
        { label: "Hydraulic Fluid", value: "All-Weather Synthetic Low-Viscosity Oil (-40°C to +125°C)" },
        { label: "Seal Specification", value: "Multi-Lip Viton / NOK High-Pressure Oil Seal" },
        { label: "Endurance Test", value: "100,000 Cycles Dynamic Full-Stroke Durability Validation" },
        { label: "Homologation", value: "ECE R90 Certified Equivalent Matching Quality" }
      ],
      oemRefs: ["Mercedes A 205 320 01 30", "BMW 33 52 6 868 362", "Audi 4G0 513 035", "VW 5Q0 513 029"],
      platforms: "Audi A6/A8 · BMW 5/7 Series · Mercedes E-Class · VW Passat / Golf VII"
    },
    "filtration-systems": {
      title: "Precision Engine & Cabin Filtration Systems",
      badge: "Filtration",
      image: "images/01_Filters.webp",
      desc: "Comprehensive OE-grade filtration covering air, oil, fuel and multi-stage cabin air. Micro-glass fiber synthetic media delivers 99.8% particle separation down to 3 microns while maintaining minimal differential pressure.",
      specs: [
        { label: "Separation Efficiency", value: "99.8% @ 5 Micron (Beta 200 Ratio)" },
        { label: "Test Benchmark", value: "ISO 5011 (Air) / ISO 4548-12 (Oil) / ISO 19438 (Fuel)" },
        { label: "Cabin Filter Media", value: "4-Stage Non-Woven Synthetic + Activated Coconut Shell Charcoal" },
        { label: "Anti-Drainback Valve", value: "Medical-grade Silicone Membrane (tested to -40°C)" },
        { label: "Burst Strength", value: "20 Bar Canister Hydrostatic Pressure" },
        { label: "Gasket Material", value: "NBR High-Temperature Nitrile Rubber (Leak-Proof Seal)" }
      ],
      oemRefs: ["BMW 11 42 8 575 211", "Mercedes A 654 094 00 04", "Audi 06L 115 562 B", "Toyota 04152-YZZA6"],
      platforms: "Universal fitment across German, European and Global powertrain platforms"
    },
    "air-suspension": {
      title: "Airmatic Active Air Struts & Bellows",
      badge: "Pneumatic Chassis",
      desc: "Stokes Airmatic replacement units feature multilayer cross-cord vulcanized rubber sleeves and precision aircraft-grade aluminum crimp rings, restoring factory ride height leveling and comfort on luxury chassis.",
      specs: [
        { label: "Bellow Elastomer", value: "3-Ply Continental Cross-Cord Synthetic Rubber" },
        { label: "Burst Rating", value: "35 Bar Hydrostatic Proof Pressure (3x Working Pressure)" },
        { label: "Crimp Rings", value: "Aircraft Grade 6061-T6 Aluminum CNC Swaged" },
        { label: "Active Solenoid", value: "Integrated Continuous Damping Control (CDC) proportional valve" },
        { label: "Fatigue Life", value: "Over 2,500,000 Oscillation Cycles under full payload" },
        { label: "Residual Pressure", value: "Integrated brass 3.5 Bar check valve prevents air drop" }
      ],
      oemRefs: ["Mercedes A 222 320 47 13", "Porsche 9Y0 616 038", "Audi 4M0 616 039", "Land Rover LR095830"],
      platforms: "Mercedes S-Class (W222/W223) · Porsche Cayenne/Panamera · Audi Q7 · Range Rover"
    },
    "electrical-components": {
      title: "Automotive Sensors & Electrical Components",
      badge: "Vehicle Electronics",
      desc: "Solid-state electronic transducers, Hall-effect speed sensors, electronic throttle bodies and alternator regulator assemblies manufactured to withstand harsh engine bay vibration and electrical voltage spikes.",
      specs: [
        { label: "Sensor Technology", value: "Differential Hall-Effect Solid State IC" },
        { label: "Waterproof Ingress", value: "IP67 / IP69K High-Pressure Steam Wash Resistant" },
        { label: "Operating Range", value: "-40°C to +150°C Continuous Under-Hood Environment" },
        { label: "Connector Pins", value: "Gold / Silver-Plated Phosphor Bronze (Corrosion-Free)" },
        { label: "EMC Compliance", value: "ISO 7637-2 Automotive Transient Immunity (Level IV)" },
        { label: "Response Latency", value: "< 1.5 Milliseconds signal pulse propagation" }
      ],
      oemRefs: ["Mercedes A 205 905 80 03", "BMW 34 52 6 869 321", "Audi 8K0 927 803", "VW 7L0 907 597"],
      platforms: "Mercedes-Benz · BMW · Audi · Porsche · VW Group · Land Rover"
    },
    "air-compressors": {
      title: "Suspension Air Compressors & Valve Bodies",
      badge: "Pneumatic Power",
      desc: "High-output 12V suspension air compressors paired with high-precision 6-port solenoid distribution blocks. Designed for whisper-quiet vibration-isolated operation and rapid reservoir re-pressurization.",
      specs: [
        { label: "Maximum Pressure", value: "23.5 Bar Continuous Duty Output" },
        { label: "Flow Capacity", value: "32 Liters / Minute @ 10 Bar" },
        { label: "Thermal Protection", value: "Integrated 120°C Bi-Metallic Automatic Cutoff Switch" },
        { label: "Solenoid Ports", value: "6-Port Precision Anodized Aluminum Distribution Block" },
        { label: "Actuation Time", value: "10–12 Millisecond Solenoid Valve Open/Close Latency" },
        { label: "Isolation Mounts", value: "Included 3-Point Silicone-Rubber Acoustic Isolators" }
      ],
      oemRefs: ["Mercedes A 212 320 04 04", "Porsche 958 358 901 02", "Land Rover LR023964", "BMW 37 20 6 875 176"],
      platforms: "Mercedes E/CLS/S/GLE · Porsche Cayenne · Range Rover Sport · BMW X5/7-Series"
    },
    "engine-mountings": {
      title: "Hydro-Elastic Engine & Gearbox Mountings",
      badge: "Powertrain NVH",
      image: "images/04_Engine_Components.webp",
      desc: "Stokes hydraulic engine mounts feature a dual-chamber glycol reservoir tuned to cancel primary engine rumble and torque recoil, isolating the chassis from powertrain noise, vibration, and harshness (NVH).",
      specs: [
        { label: "Damping Medium", value: "Glycol-Based Hydraulic Fluid with internal orifice restrictor" },
        { label: "Elastomer Compound", value: "Natural Rubber (NR) Vulcanized Durometer 60 ± 5 Shore A" },
        { label: "Housing Metallurgy", value: "High-Strength Die-Cast Aluminum (AlSi9Cu3)" },
        { label: "Tensile Strength", value: "Anti-shear interlocking safety core withstands > 25 kN" },
        { label: "Resonance Isolation", value: "Attenuates 85% of engine harmonic frequencies (20–250 Hz)" },
        { label: "Temperature Range", value: "-40°C to +110°C Continuous Engine Bay Duty" }
      ],
      oemRefs: ["Mercedes A 205 240 60 00", "BMW 22 11 6 875 630", "Audi 4M0 199 371 FA", "VW 5Q0 199 855 AA"],
      platforms: "Mercedes-Benz C/E-Class · BMW 3/5 Series · Audi A4/A6 · VW Passat / Tiguan"
    },
    "strut-mounts": {
      title: "Top Strut Mounts, Bearings & Protection Kits",
      badge: "Suspension Hardware",
      image: "images/03_Ball_Joints_and_Tie_Rod_Ends.webp",
      desc: "Upper suspension strut guide mountings featuring integrated sealed angular ball bearings, micro-cellular polyurethane progressive bump stops, and durable thermoplastic elastomeric accordion dust gaiters.",
      specs: [
        { label: "Bearing Assembly", value: "Sealed Deep-Groove Angular Contact Steel Ball Bearing" },
        { label: "Bump Stop Material", value: "Micro-Cellular Polyurethane (PUR) with Progressive Stiffness" },
        { label: "Dust Boot Bellows", value: "Thermoplastic Polyester Elastomer (TPE-E) Tear-Resistant" },
        { label: "Mounting Flange", value: "Reinforced Stamped Steel with Anti-Corrosive Zinc Phosphating" },
        { label: "Steering Friction", value: "< 0.8 Nm Rotational Torque under full axial pre-load" },
        { label: "Durability Benchmark", value: "Exceeds 150,000 dynamic steering stroke cycles" }
      ],
      oemRefs: ["BMW 31 30 6 863 135", "Mercedes A 205 323 00 20", "Audi 8K0 412 377 C", "VW 5Q0 412 331 D"],
      platforms: "BMW G20/G30 · Mercedes W205/W213 · Audi B9/C8 · VW Golf/Passat MQB"
    },
    "rubber-suspension": {
      title: "Vulcanized Rubber Suspension Components & Bushes",
      badge: "Elastomer Bushings",
      desc: "High-resilience rubber-to-metal bonded subframe mountings, control arm hydro-bushes, and anti-roll bar pivot insulators engineered to maintain suspension geometry under extreme braking and cornering G-forces.",
      specs: [
        { label: "Bonding Technology", value: "Chemlok Adhesive Chemical Vulcanization (Metal-to-Rubber)" },
        { label: "Elastomeric Blend", value: "High-Purity Natural Rubber (NR) / Polybutadiene (BR)" },
        { label: "Inner/Outer Sleeves", value: "Seamless Precision Steel Tubes (DIN 2391 E235)" },
        { label: "Dynamic Modulus", value: "Tuned Radial & Axial Spring Rates matching OE specifications" },
        { label: "Aging Resistance", value: "Ozone Chamber Resistance 50 pphm @ 40°C for 72 Hours" },
        { label: "Operating Life", value: "Tested to > 200,000 cycles without bond delamination" }
      ],
      oemRefs: ["Mercedes A 212 333 00 14", "BMW 31 12 6 852 991", "Audi 8W0 407 183 B", "Porsche 95B 407 183"],
      platforms: "Universal German and European Multilink Suspension Systems"
    }
  };

  function initPartCardsModal() {
    var partCards = document.querySelectorAll('.part-card');
    if (!partCards.length) return;

    var modalOverlay = document.getElementById('spec-modal');
    if (!modalOverlay) {
      modalOverlay = document.createElement('div');
      modalOverlay.id = 'spec-modal';
      modalOverlay.className = 'spec-modal-overlay';
      modalOverlay.innerHTML = [
        '<div class="spec-modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">',
        '  <div class="spec-modal-header">',
        '    <div>',
        '      <span class="part-card-badge" id="modal-badge" style="position:static; display:inline-block; margin-bottom:6px;">OE Benchmark</span>',
        '      <h3 id="modal-title" style="margin:0; font-size:22px; color:#191919;">Component Specification</h3>',
        '    </div>',
        '    <button type="button" class="spec-modal-close" id="modal-close-btn" aria-label="Close dialog">✕</button>',
        '  </div>',
        '  <div class="spec-modal-content">',
        '    <div id="modal-media-box" style="text-align:center; padding:16px; background:#F8F9FA; margin-bottom:18px; border:1px solid #E5E7EB; border-radius:3px;"></div>',
        '    <p id="modal-desc" style="font-size:14.5px; color:#5A5D64; line-height:1.6; margin-bottom:16px;"></p>',
        '    <h4 style="font-size:15px; margin:0 0 8px; color:#191919; text-transform:uppercase; letter-spacing:0.5px;">Laboratory & Material Specifications</h4>',
        '    <table class="spec-table" id="modal-specs-table"><tbody></tbody></table>',
        '    <div style="background:#F4F4F6; padding:14px; border-left:3px solid #C8102E; border-radius:2px; margin:16px 0;">',
        '      <strong style="display:block; font-size:12px; text-transform:uppercase; color:#C8102E; margin-bottom:4px;">Verified Vehicle Platforms:</strong>',
        '      <span id="modal-platforms" style="font-size:13.5px; color:#191919;"></span>',
        '    </div>',
        '    <div style="margin-bottom:20px;">',
        '      <strong style="display:block; font-size:12px; text-transform:uppercase; color:#5A5D64; margin-bottom:6px;">OEM Cross-Reference Numbers:</strong>',
        '      <div id="modal-oem-chips" style="display:flex; flex-wrap:wrap; gap:6px;"></div>',
        '    </div>',
        '    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-top:1px solid #E5E7EB; padding-top:16px;">',
        '      <span style="font-size:12.5px; color:#5A5D64;">ISO 9001:2015 · 3-Year 100,000 km Stokes Guarantee</span>',
        '      <a href="contact-form.html" class="btn btn-primary" style="padding:10px 18px; font-size:13px;">Request Wholesale Quotation →</a>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join('\n');
      document.body.appendChild(modalOverlay);

      var closeBtn = document.getElementById('modal-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
      }
      modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) closeModal();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
          closeModal();
        }
      });
    }

    function closeModal() {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    function openModalForCard(card) {
      var catId = card.getAttribute('data-category-id') || '';
      var data = PART_SPECS_DATA[catId];
      if (!data) return;

      var modalBadge = document.getElementById('modal-badge');
      var modalTitle = document.getElementById('modal-title');
      var modalDesc = document.getElementById('modal-desc');
      var modalMediaBox = document.getElementById('modal-media-box');
      var modalTable = document.getElementById('modal-specs-table');
      var modalPlatforms = document.getElementById('modal-platforms');
      var modalOemChips = document.getElementById('modal-oem-chips');

      if (modalBadge) modalBadge.textContent = data.badge;
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalDesc) modalDesc.textContent = data.desc;
      if (modalPlatforms) modalPlatforms.textContent = data.platforms;

      if (modalMediaBox) {
        var cardMedia = card.querySelector('.part-card-media');
        if (cardMedia) {
          modalMediaBox.innerHTML = '';
          var clone = cardMedia.cloneNode(true);
          var badge = clone.querySelector('.part-card-badge');
          if (badge) badge.remove();
          modalMediaBox.appendChild(clone);
        }
      }

      if (modalTable) {
        var tbody = modalTable.querySelector('tbody');
        tbody.innerHTML = '';
        data.specs.forEach(function (sp) {
          var tr = document.createElement('tr');
          tr.innerHTML = '<th>' + sp.label + '</th><td>' + sp.value + '</td>';
          tbody.appendChild(tr);
        });
      }

      if (modalOemChips) {
        modalOemChips.innerHTML = '';
        data.oemRefs.forEach(function (ref) {
          var chip = document.createElement('code');
          chip.style.cssText = 'background:#ECEDEF; padding:4px 8px; border-radius:2px; font-size:12.5px; font-weight:700; color:#191919;';
          chip.textContent = ref;
          modalOemChips.appendChild(chip);
        });
      }

      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    partCards.forEach(function (card) {
      card.addEventListener('click', function (e) {
        // Prevent if user clicked an explicit external link
        if (e.target.tagName.toLowerCase() === 'a' && e.target.getAttribute('href') && e.target.getAttribute('href').indexOf('.html') !== -1) {
          return;
        }
        e.preventDefault();
        openModalForCard(card);
      });
    });
  }

  // --- Floating Back to Top Button ---
  function initBackToTop() {
    var btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.innerHTML = '↑';
    btn.setAttribute('aria-label', 'Back to top of page');
    btn.style.cssText = 'position:fixed; bottom:24px; left:24px; width:44px; height:44px; border-radius:50%; background:#191919; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:18px; font-weight:700; cursor:pointer; display:none; place-items:center; z-index:9980; transition:all 0.3s ease; box-shadow:0 6px 18px rgba(0,0,0,0.25);';

    btn.addEventListener('mouseenter', function () {
      btn.style.background = '#C8102E';
      btn.style.transform = 'translateY(-3px)';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.background = '#191919';
      btn.style.transform = 'none';
    });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.body.appendChild(btn);

    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        btn.style.display = 'grid';
      } else {
        btn.style.display = 'none';
      }
    });
  }

  // --- Animated Counters for Metrics, Percentages & Stats ---
  function initAnimatedCounters() {
    var nodes = document.querySelectorAll('.metric-number, .tech-metric-val, .stat-number, .pa-static-metric');
    if (!nodes.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    var items = [];
    nodes.forEach(function (el) {
      if (el.getAttribute('data-counter-bound') === 'true') return;
      var raw = (el.textContent || '').trim();
      if (!raw || /\d+:\d+/.test(raw)) return; // Skip time strings like 17:00

      var m = raw.match(/^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
      if (!m) return;

      var prefix = m[1];
      var numToken = m[2];
      var suffix = m[3];
      var target = parseFloat(numToken.replace(/,/g, ''));
      if (isNaN(target) || target <= 0) return;

      var decMatch = numToken.match(/\.(\d+)/);
      var decimals = decMatch ? decMatch[1].length : 0;
      var useCommas = numToken.indexOf(',') !== -1;

      el.setAttribute('data-counter-bound', 'true');
      el.setAttribute('data-counter-raw', raw);
      items.push({
        el: el,
        raw: raw,
        prefix: prefix,
        suffix: suffix,
        target: target,
        decimals: decimals,
        useCommas: useCommas,
        started: false
      });
    });

    if (!items.length) return;

    function formatValue(val, decimals, useCommas) {
      var fixed = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      if (!useCommas) return fixed;
      var parts = fixed.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.');
    }

    function animateItem(item) {
      if (item.started) return;
      item.started = true;
      var duration = 1200;
      var startTime = null;

      function step(ts) {
        if (startTime === null) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = item.target * eased;
        if (progress >= 1) {
          item.el.textContent = item.raw;
        } else {
          item.el.textContent = item.prefix + formatValue(current, item.decimals, item.useCommas) + item.suffix;
          window.requestAnimationFrame(step);
        }
      }

      item.el.textContent = item.prefix + formatValue(0, item.decimals, item.useCommas) + item.suffix;
      window.requestAnimationFrame(step);
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          for (var i = 0; i < items.length; i++) {
            if (items[i].el === entry.target) {
              animateItem(items[i]);
              observer.unobserve(entry.target);
              break;
            }
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -20px 0px' });

      items.forEach(function (item) {
        observer.observe(item.el);
      });
    } else {
      items.forEach(animateItem);
    }
  }

})();
