import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const phone = document.querySelector<HTMLElement>("#phone")!;
const lensLayers = phone.querySelectorAll<HTMLElement>(".layer.camera");

const spin = { hero: 0, cam: 0 };
const applySpin = () =>
	phone.style.setProperty("--ry", `${spin.hero + spin.cam}deg`);

const slide = { out: 0, back: 0, end: 0, order: 0, y: 0 };
const applySlide = () => {
	const x = slide.out - slide.back + slide.end - slide.order;
	phone.style.translate = `${x}vw ${slide.y}px`;
};

gsap
	.timeline({
		defaults: { ease: "none" },
		scrollTrigger: {
			trigger: "#hero",
			start: "top top",
			end: "+=200%",
			pin: true,
			scrub: 1,
		},
	})
	.to(spin, { hero: 180, onUpdate: applySpin });

const camTl = gsap.timeline({
	defaults: { ease: "none" },
	scrollTrigger: {
		trigger: "#camera",
		start: "top top",
		end: "+=500%",
		pin: true,
		scrub: 1,
	},
	onUpdate: () => {
		const t = camTl.time();
		phone.classList.toggle("lens-open", t > 1 && t < 4);
	},
});

camTl
	.to(spin, { cam: 60, duration: 1, onUpdate: applySpin })
	.to(lensLayers, {
		z: (i: number) => (i - 18) * 0.5 - (9 - i) * 3,
		duration: 1.5,
		ease: "power1.inOut",
	})
	.to(
		lensLayers,
		{
			z: (i: number) => (i - 18) * 0.5,
			duration: 1,
			ease: "power1.inOut",
		},
		"+=0.5",
	)
	.to(spin, { cam: -180, duration: 1, onUpdate: applySpin }, "<")
	.to(slide, {
		end: 110,
		duration: 1,
		ease: "power1.in",
		onUpdate: applySlide,
	});

gsap.to(slide, {
	order: 110,
	ease: "power1.out",
	onUpdate: applySlide,
	scrollTrigger: {
		trigger: "section.order",
		start: "top bottom",
		end: "top top",
		scrub: 1,
	},
});

// 4. Pin the order section, then bring the phone back
const orderTl = gsap.timeline({
	scrollTrigger: {
		trigger: "section.order",
		start: "top top", // section fully in view
		end: "+=150%",
		pin: true,
		scrub: 1,
	},
});

orderTl
	.to(slide, {
		order: 110,
		duration: 1,
		ease: "power1.out",
		onUpdate: applySlide,
	})
	.to({}, { duration: 0.5 }); // hold before unpinning

// 5. After the pin ends, scroll the phone up with the section
const follow = (self: ScrollTrigger) => {
	slide.y = -Math.max(0, self.scroll() - self.start);
	applySlide();
};

ScrollTrigger.create({
	start: () => orderTl.scrollTrigger!.end,
	end: "max",
	onUpdate: follow,
	onRefresh: follow,
});
