const nav = document.getElementById("nav");

const menu = document.getElementById("menu");
const menu_btn = document.getElementById("menu-btn");

if (nav) {
	let owy = 0;
	let yp = 0;

	const handle_nav = () => {
		const wy = Math.max(window.scrollY, 0); // ignore overscroll bounce
		const min = -Math.min(nav.offsetHeight, wy);

		yp = Math.min(0, Math.max(min, yp - (wy - owy)));
		nav.style.setProperty("--yp", `${yp}px`);

		owy = wy;
	};

	window.addEventListener(
		"scroll",
		() => {
			if (menu?.classList.contains("visible"))
				menu?.classList.remove("visible");
			if (menu_btn?.classList.contains("closed"))
				menu_btn?.classList.remove("closed");
			handle_nav();
		},
		{ passive: true },
	);
	handle_nav();
}

if (menu_btn) {
	menu_btn.addEventListener("click", (e) => {
		e.preventDefault();

		menu?.classList.toggle("visible");
		menu_btn.classList.toggle("closed");
	});
}

menu?.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => {
		menu.classList.remove("visible");
		menu_btn?.classList.remove("closed");
		menu_btn?.setAttribute("aria-expanded", "false");
		menu_btn?.setAttribute("aria-label", "Open menu");
	});
});
