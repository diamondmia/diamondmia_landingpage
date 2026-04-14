const CTA_FILE = "src/CTA";
const FALLBACK_LINES = [
  "想要「鑽石避坑指南」點擊下面 Whatsapp Link",
  "DIAMOND MIA 大量閃鑽石存貨，知道你的預算和要求後，我會直接發給你。",
  "點擊連結即可開始。",
];
const FALLBACK_WA = "https://wa.me/85284934134";

function normalizeWhatsAppLink(link) {
  const trimmed = (link || "").trim();
  if (!trimmed) {
    return FALLBACK_WA;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed.replace(/^\/+/, "")}`;
}

function buildPrefilledLink(rawLink, message) {
  const url = new URL(normalizeWhatsAppLink(rawLink));
  if (!url.searchParams.has("text") && message) {
    url.searchParams.set("text", message.replace(/[0-9]\uFE0F?\u20E3/g, "").trim());
  }
  return url.toString();
}

function populateCTA(lines, link) {
  const safeLines = [...FALLBACK_LINES];
  lines.forEach((line, index) => {
    if (index < safeLines.length && line.trim()) {
      safeLines[index] = line.trim();
    }
  });

  document.querySelectorAll("[data-cta-line]").forEach((node) => {
    const index = Number(node.getAttribute("data-cta-line"));
    node.textContent = safeLines[index] || "";
  });

  const href = buildPrefilledLink(link, safeLines[0]);
  document.querySelectorAll("[data-wa-link]").forEach((node) => {
    node.setAttribute("href", href);
  });
}

async function loadCTA() {
  try {
    const response = await fetch(CTA_FILE);
    if (!response.ok) {
      throw new Error(`CTA file request failed: ${response.status}`);
    }

    const text = await response.text();
    const rows = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const waLink = rows.find((line) => /wa\.me\//i.test(line)) || FALLBACK_WA;
    const copyLines = rows.filter((line) => !/wa\.me\//i.test(line));

    populateCTA(copyLines, waLink);
  } catch (error) {
    populateCTA(FALLBACK_LINES, FALLBACK_WA);
    console.error(error);
  }
}

function revealSections() {
  const sections = document.querySelectorAll(
    ".hero-copy, .hero-media, .editorial-band, .benefit-section, .final-cta",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18 },
  );

  sections.forEach((section) => observer.observe(section));
}

loadCTA();
revealSections();
