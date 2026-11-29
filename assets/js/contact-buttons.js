document.addEventListener("DOMContentLoaded", function () {

  // Detectar si estamos en index
  const isHome =
    window.location.pathname === "/" ||
    window.location.pathname.includes("index.html");

  // Posición dinámica
  const sidePosition = isHome ? "left:20px;" : "right:20px;";

  const buttons = `
  
  <!-- BOTÓN LLAMAR -->
  <a href="tel:+526646351809"
  onclick="gtag('event','click_call',{'event_category':'contact','event_label':'telefono'});"
  style="
    position:fixed;
    bottom:max(16px, env(safe-area-inset-bottom));
    ${sidePosition}
    background:#28557d;
    color:white;
    display:inline-flex;
    align-items:center;
    min-height:44px;
    padding:0 14px;
    font-size:14px;
    border-radius:50px;
    font-weight:bold;
    text-decoration:none;
    box-shadow:0 4px 12px rgba(0,0,0,0.3);
    z-index:9999;
    font-family:Arial,sans-serif;
  ">
  Llamar
  </a>

`;

  document.body.insertAdjacentHTML("beforeend", buttons);

});
