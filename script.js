const WHATSAPP_NUMBER = "55119XXXXXXXX";
const GOOGLE_ADS_CONVERSION_SEND_TO = "";

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const waLinks = document.querySelectorAll(".js-wa-link");
  const defaultMsg = "Olá, Maurílio! Gostaria de falar sobre consultoria técnica ou orçamento industrial B2B.";

  waLinks.forEach((link) => {
    const msg = link.getAttribute("data-wa-msg") || defaultMsg;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

    link.setAttribute("href", url);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");

    link.addEventListener("click", () => {
      if (GOOGLE_ADS_CONVERSION_SEND_TO && typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: GOOGLE_ADS_CONVERSION_SEND_TO,
        });
      }
    });
  });
});
