
/* FILAPREÇO v3 motion: revelação ao rolar, contador do hero, inclinação 3D leve e barra de leitura.
   Não altera app.js, fórmulas, IDs nem o SEO. */
(function(){
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Barra de progresso de leitura */
  var bar = document.createElement("div");
  bar.id = "fpScrollProgress";
  document.body.appendChild(bar);
  function onScroll(){
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  document.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  /* Revelação suave dos blocos conforme entram na tela */
  var sel = ".step-card,.faq-grid article,.guide-card,.about-values article,.contact-option,.preview-card,.closing-cta,.contact-card,.about-hero,.panel,.finance-card,.detail-card,.seo-content,.social-card";
  var els = document.querySelectorAll(sel);
  els.forEach(function(el, i){
    el.classList.add("reveal");
    el.style.transitionDelay = ((i % 3) * 70) + "ms";
  });
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function(el){ el.classList.add("inview"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add("inview"); io.unobserve(e.target); }
      });
    }, {threshold: 0.12});
    els.forEach(function(el){ io.observe(el); });
  }

  /* Contador do preço no cartão da Início: 0 -> R$ 19,00 */
  var priceEl = document.querySelector(".preview-price strong");
  if (priceEl && !reduce) {
    var target = 19, start = null;
    function fmt(v){ return v.toFixed(2).replace(".", ","); }
    function tick(ts){
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1200, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      priceEl.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* Inclinação 3D sutil ao passar o mouse (desktop, sem reduced-motion) */
  if (!reduce && window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".preview-card").forEach(function(card){
      card.addEventListener("mousemove", function(ev){
        var r = card.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5;
        var y = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(800px) rotateY(" + (x*6) + "deg) rotateX(" + (-y*6) + "deg)";
      });
      card.addEventListener("mouseleave", function(){ card.style.transform = ""; });
    });
  }
})();
