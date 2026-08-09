export default function renderContact() {
	const content = document.getElementById("content");

	const heading = document.createElement("h1");
	heading.textContent = "Contact Us";

	const text = document.createElement("p");
	text.textContent = "Call us at 98765-43210 or visit us at MG Road, Delhi.";

	content.appendChild(heading);
	content.appendChild(text);
}
