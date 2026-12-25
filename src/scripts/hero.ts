import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
	defaults: { ease: "power1.inOut" },
	scrollTrigger: {
		trigger: ".hero",
		start: "top top",
		end: "+=1500",
		scrub: 1,
		pin: true,
	},
});

tl.to("#hero_phone", { "--ry": "210deg", duration: 2 }, 0)
	.to(".hero .intro", { autoAlpha: 0, y: -40, duration: 0.6 }, 0.3)
	.fromTo(".hero .specs", { y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 1)
	.to(
		"#hero_phone .layer.camera",
		{ z: (i) => (i - 18) * 0.5 - (9 - i) * 14, duration: 1 },
		1.4,
	)
	.to({}, { duration: 0.5 });
