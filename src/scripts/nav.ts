const nav = document.getElementById("nav");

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

	window.addEventListener("scroll", handle_nav, { passive: true });
	handle_nav();
}
