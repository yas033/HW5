
import { getProjectShowCSS } from './Project-show-css.js';

class ProjectShow extends HTMLElement {
  constructor() {
    super();
    this.viewed = false;
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const id = this.getAttribute("id") || "";
    const title = this.getAttribute("title") || "Untitled";
    const genre = this.getAttribute("genre") || "Unknown Genre";
    const image = this.getAttribute("image") || "";
    const url = this.getAttribute("url") || "#";
    const description = this.getAttribute("description") || "No description provided.";

    /* */
    this.shadowRoot.innerHTML = `
      <style>${getProjectShowCSS()}</style>
      <div class="show-card" id="${id}">
        <span class="badge">VIEWED</span>
        <a href="${url}" class="visit-button" target="_blank">
          <picture>
            <source srcset="${image}" type="image/webp">
            <source srcset="${image}" type="image/png">
            <img src="${image}" alt="${title} project image">
          </picture>
        </a>
        
        <div class="info">
          <h2 class="title">${title}</h2>
          <div class="genre">${genre}</div>
          <p class="description">${description}</p>
        </div>
      </div>
    `;


    /*get the status of viewed from the localStorage*/
    const storedViewed = localStorage.getItem(`viewed-${id}`);
    if (storedViewed === "true") {
      this.viewed = true;
      this.shadowRoot.querySelector('.show-card').classList.add("viewed");
    }

    /*save the status to localStorage*/
    this.shadowRoot.querySelector('.show-card').addEventListener("click", () => {
      this.viewed = !this.viewed;
      const card = this.shadowRoot.querySelector('.show-card');
      card.classList.toggle("viewed", this.viewed);
      localStorage.setItem(`viewed-${id}`, this.viewed);

      this.dispatchEvent(new CustomEvent("viewed-toggle", {
        bubbles: true
      }));
    });
  }
}

customElements.define("project-show", ProjectShow);
console.log("project-show element defined");


/*localStorage */
function renderCards(dataArray) {
  const container = document.getElementById("gallery");
  container.innerHTML = "";
  dataArray.forEach(show => {
    const card = document.createElement("project-show");
    card.setAttribute("id", show.id);
    card.setAttribute("title", show.title);
    card.setAttribute("genre", show.genre);
    card.setAttribute("image", show.image);
    card.setAttribute("url", show.url);
    card.setAttribute("description", show.description || "No description provided.");
    container.appendChild(card); card.setAttribute("description", show.description || "No description provided.");
  });
}

window.addEventListener("DOMContentLoaded", () => {
  /* Load Local */
  document.getElementById("load-local").addEventListener("click", () => {
    const localData = JSON.parse(localStorage.getItem("myProjects")) || [];
    renderCards(localData);
  });

    // define initial data value
  localStorage.setItem("myProjects", JSON.stringify([
    {
      id: 1,
      title: "HTML",
      genre: "week1-3",
      image: "pic-html.png",
      url: "https://houses-pay-526.craft.me/BkDbewA34Gy9Go",
      description: "It was hard."
    },
    {
      id: 2,
      title: "CSS",
      genre: "Week3-4",
      image: "pic-css.png",
      url: "https://houses-pay-526.craft.me/qAdkHygjGuo1Vx",
      description: "It is harder than week 1-2!"
    },
    {
      id: 3,
      title: "Java Script",
      genre: "Week5",
      image: "pic-js.png",
      url: "https://houses-pay-526.craft.me/qAdkHygjGuo1Vx",
      description: "WOW!It's so hard!"
    }
  ]));

  /*Load Remote*/
  document.getElementById("load-remote").addEventListener("click", () => {
    fetch("./project.json")
      .then(response => response.json())
      .then(data => {
        renderCards(data);
      })
      .catch(error => console.error("Fetch error:", error));
  });

  /*reset button + copy rights */
  document.getElementById("reset-button").addEventListener("click", () => {
    localStorage.clear();
    const now = new Date();
    const timeStr = now.toLocaleString(); 
    const message = `Reset done at ${timeStr} — Copyright owned by Yanhua Shi`;
    document.getElementById("reset-info").textContent = message;
  });
});
