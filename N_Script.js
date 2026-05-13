/* ============================================================
   Netflix Clone — N_Script.js
   Language dropdown + FAQ accordion
   ============================================================ */

// ── Language dropdown ──
const languageBtn = document.getElementById("language-btn");
const languageDropdown = document.getElementById("language-dropdown");

languageBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  languageDropdown.classList.toggle("show");
});

// Close dropdown when clicking anywhere else
document.addEventListener("click", () => {
  languageDropdown.classList.remove("show");
});

// Language selection
languageDropdown.querySelectorAll("li").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.stopPropagation();
    const selected = item.textContent.trim();
    languageBtn.querySelector("span").textContent = selected;
    languageDropdown.classList.remove("show");
  });
});

// ── FAQ accordion ──
const faqItems = document.querySelectorAll(".faq ul li");

faqItems.forEach((item) => {
  item.addEventListener("click", () => {
    const isOpen = item.classList.contains("show");

    // Close all open items first
    faqItems.forEach((i) => i.classList.remove("show"));

    // Toggle clicked item
    if (!isOpen) {
      item.classList.add("show");
    }
  });
});
