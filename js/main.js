window.onload = () => {
    document.getElementById("loader").style.display = "none";
    typeText("en");
  };
  
  const textEN = `
  Welcome to EPIC —
  a world where roleplay is not played, but lived.
  
  Born from years of experience, discipline, and vision, EPIC is more than a server —
  it is a legacy forged through respect, realism, and wisdom.
  
  From our early dominance in FiveM (2022–2023) to our strategic evolution,
  we now open a new chapter.
  
  RedM is not our destination — it is our frontier.
  
  Welcome to EPIC.
  Your journey begins now.
  `;
  
  const textFR = `
  Bienvenue chez EPIC —
  un monde où le roleplay ne se joue pas, il se vit.
  
  Né de l’expérience, de la discipline et de la vision,
  EPIC est plus qu’un serveur — c’est un héritage.
  
  De FiveM à RedM, une nouvelle ère commence.
  
  Bienvenue chez EPIC.
  Votre voyage commence maintenant.
  `;
  
  function typeText(lang) {
    const target = document.getElementById("hero-text");
    const text = lang === "fr" ? textFR : textEN;
    target.innerHTML = "";
    let i = 0;
  
    const interval = setInterval(() => {
      target.innerHTML += text.charAt(i);
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 20);
  }
  
  function setLang(lang) {
    typeText(lang);
  }
  const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});
