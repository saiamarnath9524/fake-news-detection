const API_KEY = "38d2eb099c694d379fc135f18d105409";
const url = "https://newsapi.org/v2/everything?q=";

const sidebar = document.getElementById("sidebar-container");
const searchSection = document.getElementById("search-section");
const menuSection = document.getElementById("menu-section");
const toggleBtn = document.getElementById("toggle-btn");
const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-box");

window.addEventListener("load", () => fetchNews("India"));

function openSidebar(section) {
  searchSection.classList.remove("active");
  menuSection.classList.remove("active");
  if (section === "search") {
    searchSection.classList.add("active");
    sidebar.classList.add("show");
  } else if (section === "menu") {
    menuSection.classList.add("active");
    sidebar.classList.add("show");
  }
}

function closeSidebar() {
  sidebar.classList.remove("show");
  searchSection.classList.remove("active");
  menuSection.classList.remove("active");
}

searchBtn.addEventListener("click", () => {
  searchSection.classList.contains("active") ? closeSidebar() : openSidebar("search");
});

toggleBtn.addEventListener("click", () => {
  menuSection.classList.contains("active") ? closeSidebar() : openSidebar("menu");
});

document.getElementById("search").addEventListener("click", () => {
  const query = searchInput.value;
  if (!query) return;
  fetchNews(query);
  closeSidebar();
});

searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("search").click();
});

async function fetchNews(query) {
  try {
    const res = await fetch(`${url}${query}&apiKey=${API_KEY}`);
    const data = await res.json();
    bindData(data.articles);
  } catch (e) {
    console.error("Error:", e);
  }
}

function bindData(articles) {
  const cardContainer = document.getElementById("card-container");
  const newsTemplate = document.getElementById("template-news-card");
  cardContainer.innerHTML = "";

  if (!articles || articles.length === 0) {
    cardContainer.innerHTML = "<p style='font-size:18px;color:#333;'>No news articles found.</p>";
    return;
  }

  articles.forEach(article => {
    if (!article.urlToImage) return;
    const cardClone = newsTemplate.content.cloneNode(true);
    fillData(cardClone, article);
    cardContainer.appendChild(cardClone);
  });

  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 8;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * -8;
      card.style.transform = `scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "scale(1) rotateX(0) rotateY(0)";
    });
  });
}

function fillData(cardClone, article) {
  const img = cardClone.querySelector("#news-img");
  const title = cardClone.querySelector("#news-title");
  const source = cardClone.querySelector("#news-source");
  const desc = cardClone.querySelector("#news-desc");

  img.src = article.urlToImage;
  title.innerHTML = article.title || "Untitled";
  desc.innerHTML = article.description || "No description available.";

  const date = new Date(article.publishedAt).toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  source.innerHTML = `${article.source?.name || "Unknown Source"} · ${date}`;

  cardClone.firstElementChild.addEventListener("click", () => {
    window.open(article.url, "_blank");
  });
}

let curSelected = null;
function onNavItemClick(id) {
  fetchNews(id);
  const navItem = document.getElementById(id);
  curSelected?.classList.remove("active");
  curSelected = navItem;
  curSelected.classList.add("active");
  closeSidebar();
}
