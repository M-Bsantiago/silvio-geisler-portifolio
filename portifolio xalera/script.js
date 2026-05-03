let currentLang = "en";
let translations = {};

// INIT
document.addEventListener("DOMContentLoaded", async () => {

  currentLang = localStorage.getItem("lang") || "en";

  await loadLanguage(currentLang);

  await Promise.all([
    loadSection("about.html", "about-container"),
    loadSection("contact.html", "contact-container"),
    loadSection("payments.html", "payments-container")
  ]);

  applyTranslations();

});


// LOAD HTML
function loadSection(file, containerId){
  return fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(containerId).innerHTML = data;
    });
}


// LOAD JSON LANGUAGE
async function loadLanguage(lang){
  const res = await fetch(`lang/${lang}.json`);
  translations = await res.json();
}


// APPLY TEXT
function applyTranslations(){
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if(translations[key]){
      el.innerText = translations[key];
    }
  });
}


// CHANGE LANGUAGE
async function changeLang(lang){
  currentLang = lang;
  localStorage.setItem("lang", lang);

  await loadLanguage(lang);
  applyTranslations();
}


// MODAL
function openDev(){
  document.getElementById("devModal").classList.add("active");
}

function closeDev(){
  document.getElementById("devModal").classList.remove("active");
}

window.addEventListener("click", function(e){
  const modal = document.getElementById("devModal");
  if(e.target === modal){
    modal.classList.remove("active");
  }
});