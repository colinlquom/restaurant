import "./styles.css";
import renderHome from "./pages/home.js";
import renderMenu from "./pages/menu.js";
import renderContact from "./pages/contact.js";

const content = document.getElementById("content");

function clearContent() {
	content.innerHTML = "";
}

const homeBtn = document.getElementById("home-btn");
const menuBtn = document.getElementById("menu-btn");
const contactBtn = document.getElementById("contact-btn");

homeBtn.addEventListener("click", () => {
	clearContent();
	renderHome();
});

menuBtn.addEventListener("click", () => {
	clearContent();
	renderMenu();
});

contactBtn.addEventListener("click", () => {
	clearContent();
	renderContact();
});

renderHome();
