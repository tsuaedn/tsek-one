import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	site: "https://tsek-one.tsuaedn.com",
	output: "static",
	compressHTML: true,
	scopedStyleStrategy: "class",

	prefetch: {
		defaultStrategy: "hover",
	},

	build: {
		assets: "_assets",
		inlineStylesheets: "auto",
	},

	fonts: [
		{
			provider: fontProviders.google(),
			name: "Lato",
			weights: [400, 700, 900],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["sans-serif"],
			cssVariable: "--font-default",
		},
	],
});
