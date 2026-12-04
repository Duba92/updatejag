import { c as lazyRouteComponent, l as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/create-Cu09v6hB.js
var $$splitComponentImporter = () => import("./create-W8NEUMj0.mjs");
var Route = createFileRoute("/_authenticated/create")({
	validateSearch: (s) => ({ edit: typeof s["edit"] === "string" ? s["edit"] : void 0 }),
	head: () => ({ meta: [
		{ title: "Share your experience — JAG" },
		{
			name: "description",
			content: "Write, add photos and YouTube videos to share your experience."
		},
		{
			property: "og:title",
			content: "Share your experience — JAG"
		},
		{
			property: "og:description",
			content: "Your experience can guide someone."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
