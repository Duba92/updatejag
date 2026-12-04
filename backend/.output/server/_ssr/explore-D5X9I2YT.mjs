import { c as lazyRouteComponent, l as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/explore-D5X9I2YT.js
var $$splitComponentImporter = () => import("./explore-8jXELwA4.mjs");
var Route = createFileRoute("/explore")({
	validateSearch: (s) => ({
		q: typeof s["q"] === "string" ? s["q"] : "",
		tab: typeof s["tab"] === "string" ? s["tab"] : "all",
		sort: typeof s["sort"] === "string" ? s["sort"] : "latest",
		category: typeof s["category"] === "string" ? s["category"] : void 0
	}),
	head: () => ({ meta: [
		{ title: "Explore — JAG" },
		{
			name: "description",
			content: "Search and discover student experiences, photos and videos on JAG."
		},
		{
			property: "og:title",
			content: "Explore — JAG"
		},
		{
			property: "og:description",
			content: "Discover what students are sharing on JAG."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
