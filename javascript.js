const hamb = document.getElementById("hamb");
const mobile = document.getElementById("mobileMenu");
hamb.addEventListener("click", () => {
  mobile.style.display = mobile.style.display === "flex" ? "none" : "flex";
});
