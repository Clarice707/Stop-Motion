
// MODO CLARO/ESCURO


const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    toggle.textContent = "☀️ Modo claro";
  } else {
    toggle.textContent = "🌙 Modo escuro";
  }
});

// GALERIA INTERATIVA + LIGHTBOX

const imagens = document.querySelectorAll(".galeria figure");

const modal = new bootstrap.Modal(document.getElementById("modalImagem"));
const imagemAmpliada = document.getElementById("imagemAmpliada");
const legendaAmpliada = document.getElementById("legendaAmpliada");

imagens.forEach((figure) => {
  figure.addEventListener("click", (event) => {

    // clicou no coração: só favorita
    if (event.target.classList.contains("favorito")) {
      figure.classList.toggle("favorito-ativo");
      return;
    }

    // clicou na imagem: abre o lightbox
    if (event.target.tagName === "IMG") {
      imagemAmpliada.src = event.target.src;
      imagemAmpliada.alt = event.target.alt;

      const legenda = figure.querySelector("figcaption");
      legendaAmpliada.textContent = legenda ? legenda.textContent.trim() : "";

      modal.show();
      return;
    }

    // clicou em outro lugar do card (legenda): marca como ativo
    figure.classList.toggle("ativo");
  });
});

const btnTopo = document.getElementById('topo');

window.addEventListener('scroll', () => {
    btnTopo.classList.toggle('mostrar', window.scrollY > 400);
});

btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// SEÇÕES APARECENDO AO ROLAR

const secoes = document.querySelectorAll("section");

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.05 });

secoes.forEach((secao) => {
  secao.classList.add("reveal");
  observador.observe(secao);
});
