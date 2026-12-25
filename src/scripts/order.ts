const stage = document.querySelector<HTMLElement>("section.order .stage");
const phone = stage?.querySelector<HTMLElement>("#order_phone");
const colors = document.querySelector<HTMLElement>(".colors");

if (phone && colors) {
	colors.addEventListener("click", (e) => {
		const button = (e.target as Element).closest<HTMLButtonElement>(
			"button[data-color]",
		);
		const color = button?.dataset.color;
		if (!button || !color) return;

		phone.style.setProperty("--body-bd", color);

		for (const b of colors.querySelectorAll("button")) {
			b.setAttribute("aria-pressed", String(b === button));
		}
	});
}

if (stage && phone) {
	let rx = parseFloat(getComputedStyle(phone).getPropertyValue("--rx")) || 0;
	let lastX = 0;

	stage.addEventListener("pointerdown", (e) => {
		if ((e.target as Element).closest(".colors")) return;

		lastX = e.clientX;
		stage.setPointerCapture(e.pointerId);
	});

	stage.addEventListener("pointermove", (e) => {
		if (!stage.hasPointerCapture(e.pointerId)) return;

		rx += (e.clientX - lastX) * 0.4;
		lastX = e.clientX;

		phone.style.setProperty("--ry", `${rx}deg`);
	});
}
