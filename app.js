const card = document.getElementById("card");
const subscribeBtn = document.getElementById("sub-btn");
const menu = document.getElementById("menu");
const dismissBtn = document.getElementById("dismiss-btn");

subscribeBtn.addEventListener("click", () => {
  card.style.display = "none";
  menu.style.display = "block";
});

dismissBtn.addEventListener("click", () => {
  menu.style.display = "none";
  card.style.display = "flex";
});
