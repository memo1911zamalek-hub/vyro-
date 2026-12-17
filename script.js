// Replace this placeholder with your WhatsApp number in international format.
 // Example for Libya: 2189XXXXXXXX (digits only, no +, spaces or dashes).
const WHATSAPP_NUMBER = "218XXXXXXXXX";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Before publishing, add your WhatsApp number in script.js.");
    return;
  }

  const name = document.getElementById("client-name").value.trim();
  const service = document.getElementById("client-service").value;
  const details = document.getElementById("client-message").value.trim();
  const message = `Hello VYRO! My name is ${name}. I am interested in: ${service}. Project details: ${details}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
\n(async()=>{const c=window.VYRO_CONFIG||{};if(!window.supabase||!c.SUPABASE_URL||!c.SUPABASE_ANON_KEY||c.SUPABASE_URL.includes("PASTE_")||c.SUPABASE_ANON_KEY.includes("PASTE_"))return;const g=document.querySelector(".work-grid");if(!g)return;try{const db=window.supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY);const {data,error}=await db.from("portfolio_items").select("title,category,description,image_url").order("created_at",{ascending:false});if(error||!data||!data.length)return;g.replaceChildren();data.forEach(x=>{const a=document.createElement("article");a.className="work-card";const l=document.createElement("div");l.className="work-label";l.textContent="VYRO PORTFOLIO / "+x.category.toUpperCase();const v=document.createElement("div");v.className="work-visual";v.style.padding="0";const im=document.createElement("img");im.src=x.image_url;im.alt=x.title;im.loading="lazy";im.style.cssText="width:100%;height:100%;object-fit:cover";v.append(im);const cap=document.createElement("div");cap.className="work-caption";const t=document.createElement("h3");t.textContent=x.title;const c2=document.createElement("span");c2.textContent=x.category;cap.append(t,c2);a.append(l,v,cap);if(x.description){const p=document.createElement("p");p.className="concept-note";p.textContent=x.description;a.append(p)}g.append(a)})}catch(_){}})();\n