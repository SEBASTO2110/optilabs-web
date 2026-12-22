(() => {
  const caja = document.getElementById("temas");
  const buscar = document.getElementById("buscarTema");
  const actual = document.getElementById("temaActual");
  const enlaces = [...document.querySelectorAll("#listaTemas a")];
  const temas = enlaces.map((a) => document.getElementById(a.hash.slice(1)));

  // En el celular la lista de temas empieza cerrada y se cierra al elegir uno.
  const angosto = window.matchMedia("(max-width: 1000px)");
  const ajustar = () => { caja.open = !angosto.matches; };
  ajustar();
  angosto.addEventListener("change", ajustar);
  enlaces.forEach((a) => a.addEventListener("click", () => { if (angosto.matches) caja.open = false; }));

  // Marca el tema que se está leyendo.
  let marcado = null;
  const marcar = () => {
    let i = 0;
    temas.forEach((t, k) => { if (t.getBoundingClientRect().top < 180) i = k; });
    if (i === marcado) return;
    marcado = i;
    enlaces.forEach((a, k) => {
      a.classList.toggle("activo", k === i);
      if (k === i) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    actual.textContent = enlaces[i].lastChild.textContent;
    if (!angosto.matches) enlaces[i].scrollIntoView({ block: "nearest" });
  };
  marcar();
  window.addEventListener("scroll", marcar, { passive: true });

  // Busca en todo el texto de cada tema, sin importar tildes ni mayúsculas.
  const plano = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const textos = temas.map((t) => plano(t.textContent));
  buscar.addEventListener("input", () => {
    const palabras = plano(buscar.value).split(/\s+/).filter(Boolean);
    let hay = 0;
    enlaces.forEach((a, k) => {
      const va = palabras.every((p) => textos[k].includes(p));
      a.parentElement.hidden = !va;
      if (va) hay++;
    });
    document.getElementById("sinTemas").hidden = hay > 0;
  });
})();
