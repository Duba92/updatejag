import { l as lazyRouteComponent, u as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/experiences-CpkDM0cK.js
var $$splitComponentImporter = () => import("./experiences-B8CypGwP.mjs");
var Route = createFileRoute("/experiences")({
	validateSearch: (s) => ({ category: typeof s["category"] === "string" ? s["category"] : void 0 }),
	head: () => ({ meta: [
		{ title: "Student Experiences — JAG" },
		{
			name: "description",
			content: "Real stories from university students: first year, GPA, departments, dorm life, internships and more."
		},
		{
			property: "og:title",
			content: "Student Experiences — JAG"
		},
		{
			property: "og:description",
			content: "Real stories from university students."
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
