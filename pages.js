/* Stokes Germany � Page-Specific Interactive Controllers */

/* === quality-standards.html === */
(function () {
      var rows = document.querySelectorAll('.qs-stage-row');
      if (!('IntersectionObserver' in window)) {
        rows.forEach(function (r) { r.classList.add('is-visible'); });
        return;
      }
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      rows.forEach(function (r) { obs.observe(r); });
    })();

    (function () {
      var textEl = document.getElementById('qs-typewriter-text');
      if (!textEl) return;

      var phrases = [
        'Built for Reliability.',
        'Tested for Performance.',
        'Designed for Precision.',
        'Driven by Innovation.',
        'Committed to Quality.'
      ];

      function tr(s) {
        return window.StokesI18n && window.StokesI18n.translate ? window.StokesI18n.translate(s) : s;
      }

      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        textEl.textContent = tr(phrases[0]);
        window.addEventListener('stokes:langchange', function () {
          textEl.textContent = tr(phrases[0]);
        });
        return;
      }

      var typingSpeed = 65;
      var deletingSpeed = 35;
      var holdDuration = 2200;
      var nextPhraseDelay = 280;

      var phraseIndex = 0;
      var charIndex = tr(phrases[0]).length;
      var isDeleting = true;
      textEl.textContent = tr(phrases[0]);

      function tick() {
        var currentPhrase = tr(phrases[phraseIndex]);

        if (isDeleting) {
          charIndex--;
          textEl.textContent = currentPhrase.substring(0, Math.max(0, charIndex));
          if (charIndex <= 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(tick, nextPhraseDelay);
          } else {
            setTimeout(tick, deletingSpeed);
          }
        } else {
          charIndex++;
          textEl.textContent = currentPhrase.substring(0, charIndex);
          if (charIndex >= currentPhrase.length) {
            isDeleting = true;
            setTimeout(tick, holdDuration);
          } else {
            setTimeout(tick, typingSpeed);
          }
        }
      }

      setTimeout(tick, holdDuration);
    })();

/* === vehicle-compatibility.html === */
(function () {
      function tr(s) {
        return window.StokesI18n && window.StokesI18n.translate ? window.StokesI18n.translate(s) : s;
      }

      var twEl = document.getElementById('ec-typewriter-text');
      if (twEl) {
        var phrases = [
          'Precision Fitment Lookup.',
          'OEM Cross-Reference Engine.',
          'European & Asian Coverage.',
          'Düsseldorf Catalog Intelligence.'
        ];
        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
          twEl.textContent = tr(phrases[0]);
          window.addEventListener('stokes:langchange', function () { twEl.textContent = tr(phrases[0]); });
        } else {
          var pIdx = 0, cIdx = tr(phrases[0]).length, deleting = true;
          twEl.textContent = tr(phrases[0]);
          function tickType() {
            var phrase = tr(phrases[pIdx]);
            if (deleting) {
              cIdx--;
              twEl.textContent = phrase.substring(0, Math.max(0, cIdx));
              if (cIdx <= 0) {
                deleting = false;
                pIdx = (pIdx + 1) % phrases.length;
                setTimeout(tickType, 280);
              } else {
                setTimeout(tickType, 35);
              }
            } else {
              cIdx++;
              twEl.textContent = phrase.substring(0, cIdx);
              if (cIdx >= phrase.length) {
                deleting = true;
                setTimeout(tickType, 2200);
              } else {
                setTimeout(tickType, 65);
              }
            }
          }
          setTimeout(tickType, 2200);
        }
      }

      var makeEl = document.getElementById('filter-make');
      var modelEl = document.getElementById('filter-model');
      var yearEl = document.getElementById('filter-year');
      var engineEl = document.getElementById('filter-engine');
      var resetBtn = document.getElementById('filter-reset-btn');
      var searchMake = document.getElementById('search-make');
      var searchModel = document.getElementById('search-model');
      var searchYear = document.getElementById('search-year');
      var progressBar = document.getElementById('vf-progress-bar');
      var progressTrack = document.getElementById('vf-progress-bar-track');
      var progressPct = document.getElementById('vf-progress-pct');
      var progressLabel = document.getElementById('vf-progress-label');
      var vpImg = document.getElementById('vp-preview-img');
      var vpPlaceholder = document.getElementById('vp-placeholder');
      var vpTitle = document.getElementById('vp-title');
      var vpSub = document.getElementById('vp-sub');

      function buildVehicleSvgUri(make, model) {
        var mUpper = (make || 'STOKES').toUpperCase();
        var modText = (model || '').slice(0, 28);
        var isSuv = /Q[2-8]|X[1-7]|GL[ABCEKS]|Cayenne|Macan|Range|Discovery|Defender|XC|Tiguan|Touareg|Kodiaq|Karoq|F-Pace|E-Pace|Bentayga|Cullinan/i.test(model || '');
        var bodyPath = isSuv
          ? 'M32 96 L46 68 L84 52 L176 52 L222 72 L252 78 L256 98 L240 100 L32 100 Z'
          : 'M28 96 L48 76 L92 54 L168 54 L214 74 L256 80 L258 98 L240 100 L28 100 Z';
        var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 288 135">' +
          '<rect width="288" height="135" rx="8" fill="#F8F9FA"/>' +
          '<text x="16" y="24" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="11" font-weight="800" fill="#CF092D" letter-spacing="1.5">' + mUpper + '</text>' +
          '<text x="16" y="40" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="12" font-weight="700" fill="#191919">' + modText.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>' +
          '<path d="' + bodyPath + '" fill="#191919"/>' +
          '<path d="M94 58 L162 58 L194 74 L74 74 Z" fill="#ECEDEF"/>' +
          '<circle cx="76" cy="100" r="17" fill="#111827" stroke="#FFFFFF" stroke-width="3"/>' +
          '<circle cx="76" cy="100" r="7" fill="#CF092D"/>' +
          '<circle cx="212" cy="100" r="17" fill="#111827" stroke="#FFFFFF" stroke-width="3"/>' +
          '<circle cx="212" cy="100" r="7" fill="#CF092D"/>' +
          '</svg>';
        return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
      }

      function filterSelectOptions(selectEl, query) {
        if (!selectEl) return;
        var q = (query || '').trim().toLowerCase();
        var opts = selectEl.options;
        for (var i = 0; i < opts.length; i++) {
          if (i === 0 && opts[i].value === '') { opts[i].hidden = false; continue; }
          var txt = (opts[i].textContent || '').toLowerCase();
          opts[i].hidden = q.length > 0 && txt.indexOf(q) === -1;
        }
      }

      function syncFieldState(fieldId, statusId, selectEl, locked, optional) {
        var field = document.getElementById(fieldId);
        var status = document.getElementById(statusId);
        if (!field || !status || !selectEl) return;
        var hasVal = Boolean(selectEl.value);
        field.classList.toggle('is-completed', hasVal);
        status.textContent = hasVal ? '✓ Selected' : (locked ? 'Locked' : (optional ? 'Optional' : 'Required'));
      }

      function updateEuroCatUI() {
        var makeVal = makeEl ? makeEl.value : '';
        var modelVal = modelEl ? modelEl.value : '';
        var yearVal = yearEl ? yearEl.value : '';
        var engineVal = engineEl ? engineEl.value : '';

        if (searchModel) searchModel.disabled = !modelEl || modelEl.disabled;
        if (searchYear) searchYear.disabled = !yearEl || yearEl.disabled;

        syncFieldState('vf-field-make', 'vf-status-make', makeEl, false);
        syncFieldState('vf-field-model', 'vf-status-model', modelEl, !makeVal);
        syncFieldState('vf-field-year', 'vf-status-year', yearEl, !modelVal);
        syncFieldState('vf-field-engine', 'vf-status-engine', engineEl, !yearVal, true);

        var completed = (makeVal ? 1 : 0) + (modelVal ? 1 : 0) + (yearVal ? 1 : 0) + (engineVal ? 1 : 0);
        var pct = completed * 25;
        if (progressBar) progressBar.style.width = pct + '%';
        if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(pct));
        if (progressPct) progressPct.textContent = pct + '%';

        var labels = [
          'Step 0 of 4 — Select Manufacturer',
          'Step 1 of 4 — Select Model Series',
          'Step 2 of 4 — Select Model Year',
          'Ready to Find Parts (Submodel Optional)',
          'Step 4 of 4 — Ready to Find Parts'
        ];
        if (progressLabel) progressLabel.textContent = tr(labels[completed]);

        var pMake = document.getElementById('vp-pill-make');
        var pModel = document.getElementById('vp-pill-model');
        var pYear = document.getElementById('vp-pill-year');
        var pEngine = document.getElementById('vp-pill-engine');
        if (pMake) { pMake.textContent = 'Make: ' + (makeVal || '—'); pMake.classList.toggle('is-active', !!makeVal); }
        if (pModel) { pModel.textContent = 'Model: ' + (modelVal || '—'); pModel.classList.toggle('is-active', !!modelVal); }
        if (pYear) { pYear.textContent = 'Year: ' + (yearVal || '—'); pYear.classList.toggle('is-active', !!yearVal); }
        if (pEngine) { pEngine.textContent = 'Submodel: ' + (engineVal || 'Optional'); pEngine.classList.toggle('is-active', !!engineVal); }

        if (makeVal) {
          if (vpTitle) vpTitle.textContent = makeVal + (modelVal ? ' ' + modelVal : '');
          if (vpSub) vpSub.textContent = modelVal ? 'Chassis & application record active' : 'Select a model to complete chassis preview';
          if (vpImg && vpPlaceholder) {
            vpPlaceholder.style.display = 'none';
            vpImg.style.display = 'block';
            vpImg.style.animation = 'none';
            vpImg.offsetHeight;
            vpImg.style.animation = '';
            vpImg.src = buildVehicleSvgUri(makeVal, modelVal || 'Select Model');
            vpImg.alt = makeVal + ' ' + (modelVal || '') + ' preview';
          }
        } else {
          if (vpTitle) vpTitle.textContent = tr('No Vehicle Selected');
          if (vpSub) vpSub.textContent = tr('Awaiting Make & Model selection');
          if (vpImg && vpPlaceholder) {
            vpImg.style.display = 'none';
            vpPlaceholder.style.display = 'block';
          }
        }
      }

      if (searchMake) searchMake.addEventListener('input', function () { filterSelectOptions(makeEl, searchMake.value); });
      if (searchModel) searchModel.addEventListener('input', function () { filterSelectOptions(modelEl, searchModel.value); });
      if (searchYear) searchYear.addEventListener('input', function () { filterSelectOptions(yearEl, searchYear.value); });

      [makeEl, modelEl, yearEl, engineEl].forEach(function (el) {
        if (el) el.addEventListener('change', function () {
          if (el === makeEl && searchModel) searchModel.value = '';
          if ((el === makeEl || el === modelEl) && searchYear) searchYear.value = '';
          setTimeout(updateEuroCatUI, 0);
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          if (searchMake) searchMake.value = '';
          if (searchModel) searchModel.value = '';
          if (searchYear) searchYear.value = '';
          filterSelectOptions(makeEl, '');
          setTimeout(updateEuroCatUI, 0);
        });
      }

      updateEuroCatUI();

      var verifyRows = document.querySelectorAll('.ec-verify-row');
      if ('IntersectionObserver' in window) {
        var vObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              vObs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.16 });
        verifyRows.forEach(function (row) { vObs.observe(row); });
      } else {
        verifyRows.forEach(function (row) { row.classList.add('is-visible'); });
      }

      var reduceMotionQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduceMotionQuery && verifyRows.length) {
        var pTick = false;
        window.addEventListener('scroll', function () {
          if (pTick) return;
          pTick = true;
          requestAnimationFrame(function () {
            pTick = false;
            var vh = window.innerHeight || 800;
            verifyRows.forEach(function (row) {
              var media = row.querySelector('.ec-verify-media');
              if (!media) return;
              var rect = media.getBoundingClientRect();
              if (rect.bottom < 0 || rect.top > vh) return;
              var norm = (rect.top + rect.height / 2 - vh / 2) / vh;
              media.style.setProperty('--parallax-y', (norm * -18).toFixed(1) + 'px');
            });
          });
        }, { passive: true });
      }

      document.querySelectorAll('.ec-faq-wrap .faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
          setTimeout(function () {
            document.querySelectorAll('.ec-faq-wrap .faq-item').forEach(function (item) {
              var b = item.querySelector('.faq-question');
              if (b) b.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false');
            });
          }, 0);
        });
      });
    })();

/* === part-availability.html === */
(function () {
      function tr(s) {
        return window.StokesI18n && window.StokesI18n.translate ? window.StokesI18n.translate(s) : s;
      }

      /* 1. Hero Rotating Typewriter Text */
      var rotEl = document.getElementById('pa-rotator-text');
      if (rotEl) {
        var phrases = [
          'Global Availability',
          'Reliable Distribution',
          'Efficient Supply Solutions',
          'Supporting Our Partners'
        ];
        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
          rotEl.textContent = tr(phrases[0]);
          window.addEventListener('stokes:langchange', function () { rotEl.textContent = tr(phrases[0]); });
        } else {
          var pIdx = 0, cIdx = tr(phrases[0]).length, deleting = true;
          rotEl.textContent = tr(phrases[0]);
          function tick() {
            var phrase = tr(phrases[pIdx]);
            if (deleting) {
              cIdx--;
              rotEl.textContent = phrase.substring(0, Math.max(0, cIdx));
              if (cIdx <= 0) {
                deleting = false;
                pIdx = (pIdx + 1) % phrases.length;
                setTimeout(tick, 280);
              } else {
                setTimeout(tick, 35);
              }
            } else {
              cIdx++;
              rotEl.textContent = phrase.substring(0, cIdx);
              if (cIdx >= phrase.length) {
                deleting = true;
                setTimeout(tick, 2200);
              } else {
                setTimeout(tick, 65);
              }
            }
          }
          setTimeout(tick, 2200);
        }
      }

      /* 2. Counter Fallback for Browsers without Scroll-Driven animation-timeline */
      var counters = document.querySelectorAll('.stock-counter');
      var supportsTimeline = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline: view()');
      var reduceM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!supportsTimeline && !reduceM && counters.length && 'IntersectionObserver' in window) {
        var cObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var target = parseInt(el.getAttribute('data-target'), 10) || 0;
            var start = performance.now();
            var duration = 900;
            function step(now) {
              var p = Math.min(1, (now - start) / duration);
              var eased = 1 - Math.pow(1 - p, 3);
              el.style.setProperty('--num', String(Math.round(target * eased)));
              if (p < 1) requestAnimationFrame(step);
            }
            el.style.setProperty('--num', '0');
            requestAnimationFrame(step);
            cObs.unobserve(el);
          });
        }, { threshold: 0.25 });
        counters.forEach(function (c) { cObs.observe(c); });
      }

      /* 3. Supply Chain Scroll Clip-Path Reveal */
      var chainRows = document.querySelectorAll('.pa-chain-row');
      if ('IntersectionObserver' in window) {
        var rObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              rObs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.16 });
        chainRows.forEach(function (r) { rObs.observe(r); });
      } else {
        chainRows.forEach(function (r) { r.classList.add('is-visible'); });
      }
    })();

/* === customer-commitment.html === */
(function () {
      function tr(s) {
        return window.StokesI18n && window.StokesI18n.translate ? window.StokesI18n.translate(s) : s;
      }

      /* 1. Hero Rotating Typewriter Text */
      var rotEl = document.getElementById('cc-rotator-text');
      if (rotEl) {
        var phrases = [
          'Building Long-Term Partnerships',
          'Delivering Consistent Quality',
          'Supporting Global Distribution',
          'Growing Together'
        ];
        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
          rotEl.textContent = tr(phrases[0]);
          window.addEventListener('stokes:langchange', function () { rotEl.textContent = tr(phrases[0]); });
        } else {
          var pIdx = 0, cIdx = tr(phrases[0]).length, deleting = true;
          rotEl.textContent = tr(phrases[0]);
          function tick() {
            var phrase = tr(phrases[pIdx]);
            if (deleting) {
              cIdx--;
              rotEl.textContent = phrase.substring(0, Math.max(0, cIdx));
              if (cIdx <= 0) {
                deleting = false;
                pIdx = (pIdx + 1) % phrases.length;
                setTimeout(tick, 280);
              } else {
                setTimeout(tick, 35);
              }
            } else {
              cIdx++;
              rotEl.textContent = phrase.substring(0, cIdx);
              if (cIdx >= phrase.length) {
                deleting = true;
                setTimeout(tick, 2200);
              } else {
                setTimeout(tick, 65);
              }
            }
          }
          setTimeout(tick, 2200);
        }
      }

      /* 2. Partnership Journey Scroll-Driven Progress & Sequential Reveal */
      var journeyWrap = document.getElementById('cc-journey-wrap');
      if (journeyWrap) {
        if ('IntersectionObserver' in window) {
          var jObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                journeyWrap.classList.add('is-inview');
                jObs.unobserve(journeyWrap);
              }
            });
          }, { threshold: 0.2 });
          jObs.observe(journeyWrap);
        } else {
          journeyWrap.classList.add('is-inview');
        }
      }

      /* 3. Partner Reveal Fallback for Browsers without animation-timeline: view() */
      var supportsTimeline = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline: view()');
      var reduceM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!supportsTimeline && !reduceM) {
        var reveals = document.querySelectorAll('.partner-reveal');
        if ('IntersectionObserver' in window) {
          reveals.forEach(function (el) { el.classList.add('fallback-hidden'); });
          var pObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.remove('fallback-hidden');
                entry.target.classList.add('fallback-visible');
                pObs.unobserve(entry.target);
              }
            });
          }, { threshold: 0.14 });
          reveals.forEach(function (el) { pObs.observe(el); });
        }
      }
    })();
