// Wait until page is loaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("Spotify clone loaded 🎶");

  // 🔍 Search functionality
  const searchInput = document.querySelector(".search-bar");
  searchInput.addEventListener("input", (e) => {
    console.log("Searching for:", e.target.value);
    // You can filter cards based on input value
    const query = e.target.value.toLowerCase();
    document.querySelectorAll(".card").forEach((card) => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(query) ? "block" : "none";
    });
  });

  // ▶ Play button interaction
  const playButtons = document.querySelectorAll(".play");
  playButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("Play music (feature coming soon!) 🎧");
    });
  });

  // 🔁 Show All button (just logs for now)
  const showAllButtons = document.querySelectorAll(".ShowAll, .showAll");
  showAllButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("Show all items in this section.");
    });
  });

  // 👤 Login & Signup buttons
  const loginBtn = document.querySelector(".loginbtn");
  const signBtn = document.querySelector(".signbtn");

  loginBtn.addEventListener("click", () => {
    alert("Redirecting to login page...");
  });

  signBtn.addEventListener("click", () => {
    alert("Redirecting to signup page...");
  });

  // 🎨 Card hover (extra smooth effect with JS)
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "scale(1.05)";
      card.style.transition = "transform 0.3s ease";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "scale(1)";
    });
  });
});
 