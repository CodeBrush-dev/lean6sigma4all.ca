// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.lean6sigma4all.ca",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.lean6sigma4all.ca/","title_tag":"Lean Six Sigma Training Canada | Lean Six Sigma 4 ALL","meta_description":"In-house Lean Six Sigma training, coaching, and consulting for financial services and service-based organizations in Canada, Mexico, and LATAM."},{"page_url":"https://www.lean6sigma4all.ca/services","title_tag":"Lean Six Sigma Corporate Training Canada | L6S4ALL","meta_description":"Lean Six Sigma corporate training, project coaching, program development, and consulting for financial services and service-based organizations in Canada and Mexico."},{"page_url":"https://www.lean6sigma4all.ca/services-4","title_tag":"Lean Six Sigma In-House Training Canada | L6S4ALL","meta_description":"In-house Lean Six Sigma training and certification for service-based and financial services organizations in Canada and Mexico, tailored to your teams and operations."},{"page_url":"https://www.lean6sigma4all.ca/consulting-services","title_tag":"Lean Six Sigma Coaching Canada | Lean Six Sigma 4 ALL","meta_description":"Lean Six Sigma coaching and project mentoring for Green and Black Belts in Canada and Mexico to improve project results and practical application on real initiatives."},{"page_url":"https://www.lean6sigma4all.ca/coaching-and-mentoring","title_tag":"Continuous Improvement Consulting Canada | L6S4ALL","meta_description":"Lean Six Sigma consulting for service operations in Canada and Mexico to reduce rework, improve efficiency, and strengthen operational execution in financial services."},{"page_url":"https://www.lean6sigma4all.ca/program-development","title_tag":"Continuous Improvement Consulting Canada | Lean Six Sigma 4 ALL","meta_description":"Internal Lean Six Sigma program development and continuous improvement consulting for financial services and service-based organizations in Canada and Mexico."},{"page_url":"https://www.lean6sigma4all.ca/about-us","title_tag":"Lean Six Sigma Training Canada | About Lean Six Sigma 4 ALL","meta_description":"Founder-led Lean Six Sigma training, coaching, and consulting for financial services and service-based organizations in Canada, Mexico, and LATAM."},{"page_url":"https://www.lean6sigma4all.ca/contact-8","title_tag":"Lean Six Sigma Training Canada | Contact Lean Six Sigma 4 ALL","meta_description":"Contact Lean Six Sigma 4 ALL for in-house training, coaching, and consulting in Canada and Mexico for financial services and service-based organizations."}],"keywords":["Lean Six Sigma Training Canada","Lean Six Sigma Coaching Canada","Lean Six Sigma In-House Training Canada","Lean Six Sigma Corporate Training Canada","Continuous Improvement Consulting Canada","Lean Six Sigma Certification Canada","Operational Efficiency Services Canada","Financial Services Consulting Canada","Project Coaching Canada","Service-Based Organizations Consulting Canada","Process Improvement Training Canada","Green Belt Training Canada","Lean Six Sigma Coaching Mexico","Lean Six Sigma In-House Training Mexico","Lean Six Sigma Corporate Training Mexico","Continuous Improvement Consulting Mexico","Lean Six Sigma Certification Mexico","Operational Efficiency Services Mexico","Financial Services Consulting Mexico","Project Coaching Mexico","Service-Based Organizations Consulting Mexico","Process Improvement Training Mexico","Green Belt Training Mexico"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.lean6sigma4all.ca/#organization",
  "name": "Lean Six Sigma 4 ALL",
  "url": "https://www.lean6sigma4all.ca/",
  "image": [
    "https://static.wixstatic.com/media/4d002b_26f1800c2e9e46d1b212d8b7093aa3e4~mv2.png/v1/fill/w_286,h_80,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Logo%20new.png",
    "https://static.wixstatic.com/media/11062b_5f2e403e4cfa46e29ca37202af7f6f12~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/11062b_5f2e403e4cfa46e29ca37202af7f6f12~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/4d002b_26f1800c2e9e46d1b212d8b7093aa3e4~mv2.png/v1/fill/w_286,h_80,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Logo%20new.png",
  "description": "Boutique, founder-led Lean Six Sigma training, coaching, consulting, and internal program development for financial services and other service-based organizations across Canada, the US, and LATAM.",
  "areaServed": [
    {
      "@type": "Country",
      "name": "Canada"
    },
    {
      "@type": "City",
      "name": "Mexico City"
    },
    {
      "@type": "Place",
      "name": "LATAM"
    }
  ],
  "email": "mailto:alex.cornu@lean6sigma4all.com",
  "telephone": "+1-647-927-8632",
  "founder": {
    "@type": "Person",
    "name": "Alex Cornu",
    "jobTitle": "Lean Six Sigma Master Black Belt",
    "description": "Founder of L6S4ALL and Lean Six Sigma Master Black Belt with more than 26 years of experience helping organizations improve performance, build internal capability, and strengthen execution in financial services and other service-based environments."
  },
  "foundingLocation": {
    "@type": "Place",
    "name": "Canada"
  },
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Lean Six Sigma Training, Coaching, Consulting, and Program Development Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "In-house Lean Six Sigma Training and Certification",
          "url": "https://www.lean6sigma4all.ca/services-4",
          "description": "Private Lean Six Sigma training programs tailored to service-based and regulated environments, designed to build practical problem-solving and improvement capability across teams and leaders.",
          "serviceType": "In-house Lean Six Sigma training"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Project Coaching and Mentoring",
          "url": "https://www.lean6sigma4all.ca/consulting-services",
          "description": "Hands-on Lean Six Sigma project coaching and mentoring to help employees and leaders apply methods to real business challenges and drive measurable results.",
          "serviceType": "Lean Six Sigma project coaching and mentoring"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Lean Six Sigma Consulting for Service Operations",
          "url": "https://www.lean6sigma4all.ca/coaching-and-mentoring",
          "description": "Targeted Lean Six Sigma consulting support for organizations addressing process inefficiencies, delays, rework, and performance challenges in service-based operations.",
          "serviceType": "Lean Six Sigma consulting for service operations"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Internal Lean Six Sigma Program Development",
          "url": "https://www.lean6sigma4all.ca/program-development",
          "description": "Support to design, refresh, or strengthen internal Lean Six Sigma and continuous improvement programs, including structure, governance, and belt pathways.",
          "serviceType": "Internal Lean Six Sigma program development"
        }
      }
    ]
  },
  "subjectOf": {
    "@type": "WebPage",
    "@id": "https://www.lean6sigma4all.ca/#webpage",
    "url": "https://www.lean6sigma4all.ca/",
    "name": "Lean Six Sigma 4 ALL | Lean Six Sigma training and consulting for financial services",
    "description": "In-house Lean Six Sigma training, coaching, consulting, and internal program development for banks, insurers, compliance teams, contact centres, shared services, and other service-based organizations.",
    "inLanguage": "en",
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://static.wixstatic.com/media/11062b_5f2e403e4cfa46e29ca37202af7f6f12~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/11062b_5f2e403e4cfa46e29ca37202af7f6f12~mv2.jpg"
    },
    "publisher": {
      "@id": "https://www.lean6sigma4all.ca/#organization"
    }
  },
  "review": {
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": "Jodi Gordon"
    },
    "reviewBody": "Alex played a key role in developing, training, and certifying Lean Six Sigma Black Belts at TD. His ability to strengthen the program while maintaining a high-quality curriculum helped prepare practitioners to drive real operational excellence.",
    "itemReviewed": {
      "@id": "https://www.lean6sigma4all.ca/#organization"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
