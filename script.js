document.querySelector(".menu-btn").addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("mobile-menu");
});

document.getElementById("about").addEventListener("mouseover", introAboutLogoTransition);

function introAboutLogoTransition() {
    const aboutQuad = document.getElementById("about-quad");
    aboutQuad.style.top = "70%";
    aboutQuad.style.opacity = "1";
}

const checkbox = document.getElementById("checkbox");

function checkDarkMode() {
    const saved = localStorage.getItem("darkmode");

    if (saved === "true") {
        document.body.classList.add("dark");
        if (checkbox) checkbox.checked = true;
    }
} 

checkDarkMode();

checkbox?.addEventListener("change", () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("darkmode", String(isDark));
});



async function More() {
  const API_KEY = "IIRLe2ljnnuaHpaWwdTBHyLiXusJg3FilgaH7cMfZAIjCC8tzYdE5RLM";
  const jsimage = document.getElementById("explore-img");
  try {
    const response = await fetch(
      "https://api.pexels.com/v1/search?query=adventure&per_page=20",
      {headers: {Authorization: API_KEY}} );
    const originalData = await response.json();
    console.log(originalData);
    const randomIndex = Math.floor(
      Math.random() * originalData.photos.length
    );
    const image = originalData.photos[randomIndex].src.medium;
    jsimage.src = image;
  } catch (error) {
    console.error("Error:", error);
  }
}