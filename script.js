const WHATSAPP_NUMBER = "18296314212";

function openWhatsApp(message) {
  const name = document.getElementById("name")?.value?.trim() || "";
  const details = document.getElementById("details")?.value?.trim() || "";
  let text = message || "Hola, quiero solicitar una estimación para un trabajo de pintura.";
  if (name) text += `\n\nNombre: ${name}`;
  if (details) text += `\nTrabajo: ${details}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}
document.querySelectorAll(".whatsapp-link").forEach(link => link.addEventListener("click", e => {
  e.preventDefault();
  openWhatsApp(link.dataset.message);
}));
const menuToggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menuToggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",open?"true":"false")});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
