import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const hero_section = document.querySelector("section.hero");
const mobile_text = document.querySelector("#hero_phone h2");

window.addEventListener("scroll", (e) => {
	const scroll = window.scrollY;
	const limit = hero_section.clientHeight || 1000;

	if (scroll >= limit) return;
	mobile_text.style.transform = `translateX(${scroll * 0.4}px)`;
});

gsap.registerPlugin(ScrollTrigger);

gsap.to("#hero_phone", {
	"--ry": "180deg",
	ease: "none",
	scrollTrigger: {
		trigger: ".hero",
		start: "top top",
		end: "+=500",
		scrub: true,
		pin: true,
		markers: false,
	},
});
