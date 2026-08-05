document.addEventListener("DOMContentLoaded", function () {
  // ============================================================
  // HAMBURGER MENU
  // ============================================================
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("open");
      navLinks.style.display = navLinks.classList.contains("open")
        ? "flex"
        : "";
      if (navLinks.classList.contains("open")) {
        navLinks.style.position = "fixed";
        navLinks.style.top = "82px";
        navLinks.style.left = "0";
        navLinks.style.right = "0";
        navLinks.style.background = "#123a2e";
        navLinks.style.flexDirection = "column";
        navLinks.style.padding = "1.5rem";
        navLinks.style.gap = "1.25rem";
      }
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navLinks.classList.remove("open");
        navLinks.style.display = "";
      });
    });
  }

  // ============================================================
  // HERO SEARCH TABS (For Sale / To Let / Land)
  // ============================================================
  var searchTabs = document.querySelectorAll(".search-tab");
  searchTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      searchTabs.forEach(function (t) {
        t.classList.remove("active");
      });
      tab.classList.add("active");
    });
  });

  var heroSearchBtn = document.getElementById("heroSearchBtn");
  if (heroSearchBtn) {
    heroSearchBtn.addEventListener("click", function () {
      var activeTab = document.querySelector(".search-tab.active");
      var type = activeTab ? activeTab.getAttribute("data-type") : "sale";
      var query = document.getElementById("heroSearch").value;
      window.location.href =
        "listings.html?type=" + type + "&q=" + encodeURIComponent(query);
    });
  }

  // ============================================================
  // LISTINGS FILTER (on listings.html) — type + beds + price + keyword, combined
  // ============================================================
  var filterBtns = document.querySelectorAll(".filter-btn");
  var listingCards = document.querySelectorAll(".listing-card[data-category]");
  var bedFilter = document.getElementById("bedFilter");
  var priceFilter = document.getElementById("priceFilter");
  var urlParams = new URLSearchParams(window.location.search);
  var searchQuery = urlParams.get("q")
    ? urlParams.get("q").toLowerCase().trim()
    : "";

  function applyFilters() {
    var activeTypeBtn = document.querySelector(".filter-btn.active");
    var type = activeTypeBtn ? activeTypeBtn.getAttribute("data-filter") : "all";
    var bedsWanted = bedFilter ? bedFilter.value : "any";
    var priceRange = priceFilter ? priceFilter.value : "any";

    var visibleCount = 0;
    listingCards.forEach(function (card) {
      var category = card.getAttribute("data-category");
      var cardBeds = parseInt(card.getAttribute("data-beds"), 10) || 0;
      var cardPrice = parseInt(card.getAttribute("data-price"), 10) || 0;

      var typeMatch = type === "all" || category === type;

      var bedsMatch = true;
      if (bedsWanted !== "any") {
        var wanted = parseInt(bedsWanted, 10);
        bedsMatch = wanted === 4 ? cardBeds >= 4 : cardBeds === wanted;
      }

      var priceMatch = true;
      if (priceRange !== "any") {
        var parts = priceRange.split("-");
        var min = parseInt(parts[0], 10);
        var max = parseInt(parts[1], 10);
        priceMatch = cardPrice >= min && cardPrice <= max;
      }

      var textMatch = true;
      if (searchQuery) {
        var titleEl = card.querySelector(".listing-title");
        var landmarkEl = card.querySelector(".listing-landmark");
        var haystack =
          (titleEl ? titleEl.textContent : "") +
          " " +
          (landmarkEl ? landmarkEl.textContent : "");
        textMatch = haystack.toLowerCase().indexOf(searchQuery) !== -1;
      }

      if (typeMatch && bedsMatch && priceMatch && textMatch) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });
    var noResults = document.getElementById("noResults");
    if (noResults) {
      noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  if (filterBtns.length && listingCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        applyFilters();
      });
    });

    if (bedFilter) bedFilter.addEventListener("change", applyFilters);
    if (priceFilter) priceFilter.addEventListener("change", applyFilters);

    var params = new URLSearchParams(window.location.search);
    var typeParam = params.get("type");
    if (typeParam) {
      var matchingBtn = document.querySelector(
        '.filter-btn[data-filter="' + typeParam + '"]',
      );
      if (matchingBtn) {
        filterBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        matchingBtn.classList.add("active");
      }
    }
    applyFilters();
  }
  // ============================================================
  // FAQ ACCORDION
  // ============================================================
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    var question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        faqItems.forEach(function (i) {
          i.classList.remove("open");
        });
        if (!isOpen) item.classList.add("open");
      });
    }
  });

  // ============================================================
  // NEWSLETTER FORM
  // ============================================================
  var newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = newsletterForm.querySelector(".newsletter-input");
      var number = input.value.trim();
      if (!number) return;
      window.open(
        "https://wa.me/2348075377421?text=Hi! Please notify me of new listings. My number: " +
          encodeURIComponent(number),
        "_blank",
      );
      input.value = "";
    });
  }

  // ============================================================
  // FADE IN ON SCROLL
  // ============================================================
  var fadeEls = document.querySelectorAll(".fade-in");

  function checkFade() {
    fadeEls.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      var windowH = window.innerHeight;
      if (top < windowH - 60) {
        el.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", checkFade);
  checkFade();

  // ============================================================
  // NAVBAR SCROLL SHADOW
  // ============================================================
  var navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 40) {
        navbar.style.boxShadow = "0 8px 30px rgba(0,0,0,0.35)";
      } else {
        navbar.style.boxShadow = "none";
      }
    });
  }
});
