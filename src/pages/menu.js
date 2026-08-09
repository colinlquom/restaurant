export default function renderMenu() {
	const content = document.getElementById("content");

	const heading = document.createElement("h1");
	heading.textContent = "Our Menu";

	const list = document.createElement("ul");
	const items = ["Cheeseburger - ₹250", "Fries - ₹120", "Cold Coffee - ₹150"];

	items.forEach((item) => {
		const li = document.createElement("li");
		li.textContent = item;
		list.appendChild(li);
	});

	content.appendChild(heading);
	content.appendChild(list);
}
