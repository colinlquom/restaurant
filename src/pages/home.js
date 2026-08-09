export default function renderHome() {
	const content = document.getElementById("content");

	const heading = document.createElement("h1");
	heading.textContent = "Welcome to Our Restaurant";

	const text = document.createElement("p");
	text.textContent = "We serve the freshest, most delicious food in town. Come hungry, leave happy!";

	content.appendChild(heading);
	content.appendChild(text);
}
