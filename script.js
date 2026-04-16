/* ==========================================
   COMPANY PROFILE TEMPLATE SCRIPT
   ------------------------------------------
   EDIT CEPAT:
   - Ganti nomor WA dan pesan default di SITE_CONFIG
   ========================================== */

const SITE_CONFIG = {
  /* ====== EDITABLE: WhatsApp Number (format international, tanpa +) ====== */
  whatsappNumber: "6281234567890",
  /* ====== EDITABLE: Pesan default WhatsApp ====== */
  whatsappMessage: "Halo, saya tertarik menggunakan jasa UMKM Anda. Bisa konsultasi lebih lanjut?"
};

function buildWhatsAppLink(message = SITE_CONFIG.whatsappMessage) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

function setupWhatsAppLinks() {
  const waAnchors = document.querySelectorAll("[data-whatsapp-link]");
  waAnchors.forEach((anchor) => {
    const customMessage = anchor.getAttribute("data-wa-message");
    anchor.setAttribute("href", buildWhatsAppLink(customMessage || SITE_CONFIG.whatsappMessage));
    anchor.setAttribute("target", "_blank");
    anchor.setAttribute("rel", "noopener noreferrer");
  });
}

function setupMobileMenu() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
    });
  });
}

function setActiveNav() {
  const current = window.location.pathname.split("/").pop().toLowerCase();
  const links = document.querySelectorAll(".nav-link");

  links.forEach((link) => {
    const href = (link.getAttribute("href") || "").toLowerCase();
    const isHomeFallback = current === "" && href === "home.html";
    if (href === current || isHomeFallback) {
      link.classList.add("active");
    }
  });
}

function setupRevealAnimation() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function setupContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-form-status]");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = form.querySelector("#nama")?.value?.trim() || "Calon Klien";
    const kebutuhan = form.querySelector("#kebutuhan")?.value?.trim() || "Ingin konsultasi layanan";

    const message = `Halo, saya ${nama}. Kebutuhan saya: ${kebutuhan}. Mohon info paket layanan.`;
    status.textContent = "Mengarahkan ke WhatsApp...";

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    form.reset();

    setTimeout(() => {
      status.textContent = "Terima kasih. Tim kami akan segera merespons.";
    }, 600);
  });
}

function setYear() {
  const yearEl = document.querySelector("[data-current-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupWhatsAppLinks();
  setupMobileMenu();
  setActiveNav();
  setupRevealAnimation();
  setupContactForm();
  setYear();
});
