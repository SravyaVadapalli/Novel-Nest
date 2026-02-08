/* ===============================
   MAIN JAVASCRIPT FILE
   =============================== */

/* ---------- Mobile Menu Toggle ---------- */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", navLinks.classList.contains("show"));
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* ---------- Smooth Scrolling ---------- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");

    if (targetId.length > 1) {
      e.preventDefault();
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth"
        });
      }
    }
  });
});

/* ---------- Book Data ---------- */
const books = [
  {
    title: "Echoes of Silence",
    author: "R. Mehta",
    genre: "Mystery"
  },
  {
    title: "Lost in Pages",
    author: "A. Collins",
    genre: "Romance"
  },
  {
    title: "The Final Chapter",
    author: "S. Verma",
    genre: "Fantasy"
  }
];

/* ---------- Search Functionality ---------- */
const searchInput = document.getElementById("searchInput");
const bookCards = document.querySelectorAll(".book-card");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();

    bookCards.forEach(card => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      card.style.display = title.includes(searchValue) ? "flex" : "none";
    });
  });
}

/* ---------- Genre Filter ---------- */
const filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedGenre = button.dataset.genre;

    // update button active state
    filterButtons.forEach(b => b.classList.remove('active'));
    button.classList.add('active');

    bookCards.forEach(card => {
      const cardText = card.textContent;

      if (selectedGenre === "All" || cardText.includes(selectedGenre)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ---------- Header quick search (sync with main search) ----------
const headerSearch = document.getElementById('headerSearch');
if (headerSearch && searchInput) {
  headerSearch.addEventListener('input', () => {
    searchInput.value = headerSearch.value;
    searchInput.dispatchEvent(new Event('input'));
  });
}
