// Contenedor donde se añaden los elementos (ajusta el selector al de tu HTML)
const ui = document.querySelector(".ui");

// Número de elementos a crear (si ya lo defines en otro sitio, borra esta línea)
const totalObjetos = 20;

for (let i = 0; i < totalObjetos; i++) {
  const amor = document.createElement("div");
  amor.className = "amor";
  amor.style.setProperty("--i", i);
  amor.innerHTML = `
    <div class="amor-horizontal">
      <div class="amor-vertical"></div>
    </div>
  `;
  ui.appendChild(amor);
}