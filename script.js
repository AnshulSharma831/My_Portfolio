/* =====================================================
   Anshul Sharma — portfolio
   Vanilla JS, no dependencies (safe for GitHub Pages)
   ===================================================== */
(function () {
    "use strict";

    var root = document.documentElement;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(pointer: fine)").matches;

    /* ---------- Theme toggle ---------- */
    var themeBtn = document.querySelector(".theme-toggle");
    var themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#fafafd" : "#07070b");
        if (themeBtn) {
            themeBtn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
        }
    }
    applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
            applyTheme(next);
            try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
        });
    }

    /* ---------- Mobile menu ---------- */
    var menuBtn = document.querySelector(".menu-toggle");
    var menu = document.getElementById("nav-menu");

    function setMenu(open) {
        if (!menu || !menuBtn) return;
        menu.classList.toggle("open", open);
        document.body.classList.toggle("menu-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        var icon = menuBtn.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-bars", !open);
            icon.classList.toggle("fa-xmark", open);
        }
    }

    if (menu && menuBtn) {
        menuBtn.addEventListener("click", function () {
            setMenu(!menu.classList.contains("open"));
        });
        menu.addEventListener("click", function (e) {
            if (e.target.closest("a")) setMenu(false);
        });
        document.addEventListener("click", function (e) {
            if (menu.classList.contains("open") && !menu.contains(e.target) && !menuBtn.contains(e.target)) {
                setMenu(false);
            }
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && menu.classList.contains("open")) {
                setMenu(false);
                menuBtn.focus();
            }
        });
        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) setMenu(false);
        });
    }

    /* ---------- Scroll effects: header, progress bar, back-to-top ---------- */
    var header = document.getElementById("site-header");
    var progress = document.querySelector(".scroll-progress");
    var toTop = document.querySelector(".to-top");
    var ticking = false;

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (header) header.classList.toggle("scrolled", y > 10);
        if (progress) progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
        if (toTop) toTop.classList.toggle("show", y > 700);
        ticking = false;
    }
    window.addEventListener("scroll", function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(onScroll);
        }
    }, { passive: true });
    onScroll();

    if (toTop) {
        toTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        });
    }

    /* ---------- Scroll-spy for nav links ---------- */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
    var spyTargets = navLinks
        .map(function (a) { return document.querySelector(a.getAttribute("href")); })
        .filter(Boolean);

    if ("IntersectionObserver" in window && spyTargets.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (a) {
                    var active = a.getAttribute("href") === "#" + entry.target.id;
                    a.classList.toggle("active", active);
                    if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
                });
            });
        }, { rootMargin: "-40% 0px -55% 0px" });
        spyTargets.forEach(function (el) { spy.observe(el); });

        // Clear the highlight when back in the hero
        var hero = document.getElementById("home");
        if (hero) {
            new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) {
                    navLinks.forEach(function (a) { a.classList.remove("active"); a.removeAttribute("aria-current"); });
                }
            }, { rootMargin: "-40% 0px -55% 0px" }).observe(hero);
        }
    }

    /* ---------- Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduceMotion) {
        var revealObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }

    /* ---------- Count-up stats ---------- */
    var counters = document.querySelectorAll("[data-count]");

    function animateCount(el) {
        var target = parseFloat(el.getAttribute("data-count"));
        var suffix = el.getAttribute("data-suffix") || "";
        var duration = 1400;
        var start = null;
        function step(ts) {
            if (start === null) start = ts;
            var t = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (t < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
    }

    if ("IntersectionObserver" in window && !reduceMotion && counters.length) {
        counters.forEach(function (el) { el.textContent = "0" + (el.getAttribute("data-suffix") || ""); });
        var countObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });
        counters.forEach(function (el) { countObserver.observe(el); });
    }

    /* ---------- Typing effect in the hero ---------- */
    var typedEl = document.getElementById("typed");
    var roles = ["software engineer apprentice", "full-stack developer", "generative AI builder", "problem solver"];

    if (typedEl && !reduceMotion) {
        var roleIndex = 0;
        var charIndex = 0;
        var deleting = false;
        typedEl.textContent = "";

        (function tick() {
            var word = roles[roleIndex];
            if (!deleting) {
                charIndex++;
                typedEl.textContent = word.slice(0, charIndex);
                if (charIndex === word.length) {
                    deleting = true;
                    return setTimeout(tick, 1700);
                }
                return setTimeout(tick, 85);
            }
            charIndex--;
            typedEl.textContent = word.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                return setTimeout(tick, 400);
            }
            setTimeout(tick, 45);
        })();
    }

    /* ---------- Hero cursor spotlight + card glow ---------- */
    if (finePointer && !reduceMotion) {
        var heroEl = document.getElementById("home");
        if (heroEl) {
            heroEl.addEventListener("pointermove", function (e) {
                var r = heroEl.getBoundingClientRect();
                heroEl.style.setProperty("--sx", (e.clientX - r.left) + "px");
                heroEl.style.setProperty("--sy", (e.clientY - r.top) + "px");
            });
        }
        document.addEventListener("pointermove", function (e) {
            var card = e.target.closest ? e.target.closest(".glow-card") : null;
            if (!card) return;
            var r = card.getBoundingClientRect();
            card.style.setProperty("--mx", (e.clientX - r.left) + "px");
            card.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
    }

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Contact form (posts to Google Sheets via Apps Script) ---------- */
    var scriptURL = "https://script.google.com/macros/s/AKfycbxYVNI7cdpKr-ZsPk104Onm39zgemo7QSjWJNkLLgpKjOrPSJMEDyhtWKQ8K5MLizg6nA/exec";
    var form = document.getElementById("contact-form");
    var statusEl = document.getElementById("form-status");
    var submitBtn = document.getElementById("form-submit");
    var CONTACT_EMAIL = "anshulsharma8318@gmail.com";

    function setStatus(type, html) {
        if (!statusEl) return;
        statusEl.className = "form-status" + (type ? " " + type : "");
        statusEl.innerHTML = html || "";
    }

    function setSending(sending) {
        if (!submitBtn) return;
        submitBtn.disabled = sending;
        var label = submitBtn.querySelector(".btn-label");
        if (label) label.textContent = sending ? "Sending…" : "Send message";
    }

    if (form) {
        form.addEventListener("input", function (e) {
            if (e.target.classList) e.target.classList.remove("invalid");
        });

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            setStatus("", "");

            // Honeypot: real visitors never fill this in
            if (form.elements["website"] && form.elements["website"].value) return;

            var firstInvalid = null;
            form.querySelectorAll("[required]").forEach(function (field) {
                var bad = !field.value.trim() || !field.checkValidity();
                field.classList.toggle("invalid", bad);
                if (bad && !firstInvalid) firstInvalid = field;
            });
            if (firstInvalid) {
                setStatus("err", "Please add your name, a valid email, and a message.");
                firstInvalid.focus();
                return;
            }

            var data = new FormData(form);
            data.delete("website"); // keep the sheet columns exactly Name / Email / Message

            setSending(true);
            fetch(scriptURL, { method: "POST", body: data })
                .then(function (response) {
                    if (!response.ok) throw new Error("HTTP " + response.status);
                    setStatus("ok", "Thanks! Your message was sent. I'll get back to you soon.");
                    form.reset();
                    setTimeout(function () { setStatus("", ""); }, 8000);
                })
                .catch(function (error) {
                    console.error("Contact form error:", error);
                    setStatus("err", 'Sorry, that didn\'t go through. Please email me directly at <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + "</a>.");
                })
                .then(function () { setSending(false); });
        });
    }
})();
