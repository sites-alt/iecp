const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuToggle.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Coloque o WhatsApp da igreja com DDI + DDD + número, sem espaços.
// Exemplo: const whatsappNumber = "5512999999999";
const whatsappNumber = "";
const whatsappLink = document.getElementById("whatsappLink");

if (whatsappNumber) {
  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá! Gostaria de conhecer a IECP e saber os horários dos cultos.")}`;
} else {
  whatsappLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Para ativar este botão, adicione o WhatsApp da igreja no arquivo script.js.");
  });
}

// Pequenas animações de entrada ao rolar a página.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".intro-main, .section-heading, .community-row, .ministry-card, .events-panel, .visit-content").forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});
