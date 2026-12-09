/**
 * Cole Opus Asia Co., Ltd. — Progressive Interactive Behaviours
 * Zero external runtime dependencies. Full keyboard & ARIA support (WCAG 2.2 AA).
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNavigation();
    initLanguageAnchorPreservation();
    initLifecycleVisualisations();
    initReviewExplorers();
    initInsightsFilter();
    initContactEnquiryComposer();
  });

  /* 1. Accessible Mobile Navigation Drawer */
  function initMobileNavigation() {
    var toggleBtn = document.getElementById("nav-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    toggleBtn.addEventListener("click", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1100 && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* 2. Preserve Hash Anchors & Query Params Across EN <-> TH Switch */
  function initLanguageAnchorPreservation() {
    var langLinks = document.querySelectorAll(".lang-switch a");
    langLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        var baseHref = link.getAttribute("href");
        if (!baseHref) return;
        var suffix = (window.location.search || "") + (window.location.hash || "");
        if (suffix && baseHref.indexOf("#") === -1 && baseHref.indexOf("?") === -1) {
          link.setAttribute("href", baseHref + suffix);
        }
      });
    });
  }

  /* 3. Interactive 8-Stage Continuous Commissioning Lifecycle Visualisation */
  function initLifecycleVisualisations() {
    var modules = document.querySelectorAll("[data-lifecycle-module]");
    modules.forEach(function (mod) {
      var tabs = Array.prototype.slice.call(mod.querySelectorAll('[role="tab"]'));
      var panels = Array.prototype.slice.call(mod.querySelectorAll('[role="tabpanel"]'));
      var fillBar = mod.querySelector("[data-lifecycle-fill]");
      var pctReadout = mod.querySelector("[data-lifecycle-pct]");
      var svgNodes = Array.prototype.slice.call(mod.querySelectorAll("[data-svg-stage]"));

      if (!tabs.length || !panels.length) return;

      function activateStage(idx, focusTab) {
        tabs.forEach(function (t, i) {
          var active = i === idx;
          t.setAttribute("aria-selected", String(active));
          t.setAttribute("tabindex", active ? "0" : "-1");
          if (active && focusTab) t.focus();
        });

        panels.forEach(function (p, i) {
          if (i === idx) {
            p.removeAttribute("hidden");
          } else {
            p.setAttribute("hidden", "hidden");
          }
        });

        svgNodes.forEach(function (node, i) {
          var circle = node.querySelector("circle");
          if (!circle) return;
          if (i === idx) {
            circle.setAttribute("r", "8.5");
            circle.setAttribute("fill", "#111315");
            circle.setAttribute("stroke", "#B49A68");
            circle.setAttribute("stroke-width", "2.8");
          } else if (i < idx) {
            circle.setAttribute("r", "6");
            circle.setAttribute("fill", "#363C40");
            circle.setAttribute("stroke", "#B49A68");
            circle.setAttribute("stroke-width", "1.8");
          } else {
            circle.setAttribute("r", "6");
            circle.setAttribute("fill", "#FFFFFF");
            circle.setAttribute("stroke", "#92999E");
            circle.setAttribute("stroke-width", "1.8");
          }
        });

        var pct = tabs[idx].getAttribute("data-pct") || "15";
        if (fillBar) fillBar.style.width = pct + "%";
        if (pctReadout) pctReadout.textContent = pct + "%";
      }

      tabs.forEach(function (tab, i) {
        tab.addEventListener("click", function () {
          activateStage(i, false);
        });
        tab.addEventListener("keydown", function (e) {
          var next = null;
          if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
          if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
          if (e.key === "Home") next = 0;
          if (e.key === "End") next = tabs.length - 1;
          if (next !== null) {
            e.preventDefault();
            activateStage(next, true);
          }
        });
      });

      svgNodes.forEach(function (node, i) {
        node.style.cursor = "pointer";
        node.addEventListener("click", function () {
          activateStage(i, false);
        });
      });

      activateStage(0, false);
    });
  }

  /* 4. Interactive Six Commissioning Reviews Explorer */
  function initReviewExplorers() {
    var explorers = document.querySelectorAll("[data-review-explorer]");
    explorers.forEach(function (exp) {
      var btns = Array.prototype.slice.call(exp.querySelectorAll('[role="tab"]'));
      var cards = Array.prototype.slice.call(exp.querySelectorAll('[role="tabpanel"]'));
      if (!btns.length || !cards.length) return;

      function selectReview(idx, focusBtn) {
        btns.forEach(function (b, i) {
          var active = i === idx;
          b.setAttribute("aria-selected", String(active));
          b.setAttribute("tabindex", active ? "0" : "-1");
          if (active && focusBtn) b.focus();
        });
        cards.forEach(function (c, i) {
          if (i === idx) {
            c.removeAttribute("hidden");
          } else {
            c.setAttribute("hidden", "hidden");
          }
        });
      }

      btns.forEach(function (btn, i) {
        btn.addEventListener("click", function () {
          selectReview(i, false);
        });
        btn.addEventListener("keydown", function (e) {
          var next = null;
          if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % btns.length;
          if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + btns.length) % btns.length;
          if (next !== null) {
            e.preventDefault();
            selectReview(next, true);
          }
        });
      });

      selectReview(0, false);
    });
  }

  /* 5. Insights Editorial Theme Filter */
  function initInsightsFilter() {
    var filterBar = document.querySelector("[data-insights-filter]");
    if (!filterBar) return;
    var btns = Array.prototype.slice.call(filterBar.querySelectorAll("button[data-filter]"));
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-insight-category]"));

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-filter");
        btns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        items.forEach(function (item) {
          var match = cat === "all" || item.getAttribute("data-insight-category") === cat;
          item.style.display = match ? "" : "none";
        });
      });
    });
  }

  /* 6. Structured Project Enquiry Composer (Contact Page) */
  function initContactEnquiryComposer() {
    var form = document.getElementById("coa-enquiry-form");
    if (!form) return;

    var isThai = document.documentElement.lang === "th";
    var interestSelect = document.getElementById("f-interest");
    var stageSelect = document.getElementById("f-stage");
    var challengeInput = document.getElementById("f-challenge");

    // Pre-populate from URL query parameters (?review=02 or ?topic=strategy)
    function getQueryParam(key) {
      if (typeof URLSearchParams !== "undefined") {
        return new URLSearchParams(window.location.search).get(key);
      }
      var q = (window.location.search || "").replace(/^\?/, "").split("&");
      for (var i = 0; i < q.length; i++) {
        var kv = q[i].split("=");
        if (decodeURIComponent(kv[0] || "") === key) {
          return decodeURIComponent(kv[1] || "");
        }
      }
      return null;
    }
    var reviewParam = getQueryParam("review");
    var topicParam = getQueryParam("topic");

    var reviewMap = {
      "01": { interest: "review-01", stage: "definition" },
      "02": { interest: "review-02", stage: "design" },
      "03": { interest: "review-03", stage: "procurement" },
      "04": { interest: "review-04", stage: "functional" },
      "05": { interest: "review-05", stage: "ist" },
      "06": { interest: "review-06", stage: "handover" }
    };

    if (reviewParam && reviewMap[reviewParam]) {
      if (interestSelect) interestSelect.value = reviewMap[reviewParam].interest;
      if (stageSelect) stageSelect.value = reviewMap[reviewParam].stage;
    } else if (topicParam && interestSelect) {
      var optExists = Array.prototype.some.call(interestSelect.options, function (o) {
        return o.value === topicParam;
      });
      if (optExists) interestSelect.value = topicParam;
    }

    var resultBox = document.getElementById("enquiry-result");
    var previewPre = document.getElementById("enquiry-preview-text");
    var directMailLink = document.getElementById("enquiry-mailto-btn");
    var copyBodyBtn = document.getElementById("copy-enquiry-btn");
    var copyEmailBtn = document.getElementById("copy-email-btn");

    function validateField(input, errId) {
      var errEl = document.getElementById(errId);
      var val = (input.value || "").trim();
      var valid = val.length > 0;
      if (valid && input.type === "email") {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      }
      input.setAttribute("aria-invalid", String(!valid));
      if (errEl) errEl.classList.toggle("is-visible", !valid);
      return valid;
    }

    var requiredPairs = [
      ["f-name", "err-name"],
      ["f-org", "err-org"],
      ["f-email", "err-email"],
      ["f-location", "err-location"],
      ["f-challenge", "err-challenge"]
    ];

    requiredPairs.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) {
        el.addEventListener("input", function () {
          if (el.getAttribute("aria-invalid") === "true") {
            validateField(el, pair[1]);
          }
        });
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      var allValid = true;

      requiredPairs.forEach(function (pair) {
        var el = document.getElementById(pair[0]);
        if (el && !validateField(el, pair[1])) {
          allValid = false;
          if (!firstInvalid) firstInvalid = el;
        }
      });

      if (!allValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var name = document.getElementById("f-name").value.trim();
      var org = document.getElementById("f-org").value.trim();
      var email = document.getElementById("f-email").value.trim();
      var loc = document.getElementById("f-location").value.trim();
      var stageText = stageSelect.options[stageSelect.selectedIndex].text;
      var interestText = interestSelect.options[interestSelect.selectedIndex].text;
      var challenge = challengeInput.value.trim();

      var subject = isThai
        ? "[ติดต่อโครงการ COA] " + interestText + " — " + org + " (" + loc + ")"
        : "[COA Project Enquiry] " + interestText + " — " + org + " (" + loc + ")";

      var bodyLines = isThai
        ? [
            "เรียนทีมงาน Cole Opus Asia,",
            "",
            "ข้อมูลเบื้องต้นสำหรับขอคำปรึกษาด้านเทคนิค / โครงการ:",
            "--------------------------------------------------",
            "ชื่อผู้ติดต่อ: " + name,
            "องค์กร / บริษัท: " + org,
            "อีเมลติดต่อกลับ: " + email,
            "ที่ตั้งโครงการ: " + loc,
            "สถานะปัจจุบันของโครงการ: " + stageText,
            "หัวข้อที่สนใจ: " + interestText,
            "",
            "ความท้าทายหลัก หรือ Milestone ที่กำลังจะมาถึง:",
            challenge,
            "--------------------------------------------------",
            "(ส่งจากหน้าแบบฟอร์มเว็บไซต์ coleopusasia.com โดยไม่มีเอกสารลับแนบ)"
          ]
        : [
            "Dear Cole Opus Asia,",
            "",
            "Project / Technical Enquiry Summary:",
            "--------------------------------------------------",
            "Name: " + name,
            "Organisation: " + org,
            "Email: " + email,
            "Project Location: " + loc,
            "Current Project Stage: " + stageText,
            "Area of Interest: " + interestText,
            "",
            "Principal Challenge or Upcoming Milestone:",
            challenge,
            "--------------------------------------------------",
            "(Prepared via coleopusasia.com — high-level context only, no confidential attachments)"
          ];

      var formattedBody = bodyLines.join("\n");
      var mailtoHref =
        "mailto:info@coleopusasia.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(formattedBody);

      if (previewPre) previewPre.textContent = "To: info@coleopusasia.com\nSubject: " + subject + "\n\n" + formattedBody;
      if (directMailLink) directMailLink.setAttribute("href", mailtoHref);
      if (resultBox) {
        resultBox.classList.add("is-visible");
        resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      // Trigger user's default mail client cleanly
      window.location.href = mailtoHref;
    });

    if (copyBodyBtn) {
      copyBodyBtn.addEventListener("click", function () {
        var text = previewPre ? previewPre.textContent : "";
        if (!text || !navigator.clipboard) return;
        navigator.clipboard.writeText(text).then(function () {
          var orig = copyBodyBtn.textContent;
          copyBodyBtn.textContent = isThai ? "คัดลอกข้อความเรียบร้อยแล้ว ✓" : "Copied formatted enquiry ✓";
          setTimeout(function () { copyBodyBtn.textContent = orig; }, 2400);
        });
      });
    }

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", function () {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText("info@coleopusasia.com").then(function () {
          var orig = copyEmailBtn.textContent;
          copyEmailBtn.textContent = isThai ? "คัดลอก info@coleopusasia.com แล้ว ✓" : "Copied info@coleopusasia.com ✓";
          setTimeout(function () { copyEmailBtn.textContent = orig; }, 2400);
        });
      });
    }
  }
})();
