import { c as lazyRouteComponent, l as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/posts._id-D5Vov6X5.js
var $$splitComponentImporter = () => import("./posts._id-iyl6CuF3.mjs");
var Route = createFileRoute("/posts/$id")({
	head: () => ({ meta: [
		{ title: "Student experience — JAG" },
		{
			name: "description",
			content: "Read this student's experience on JAG."
		},
		{
			property: "og:title",
			content: "A student experience on JAG"
		},
		{
			property: "og:description",
			content: "Your Experience Can Guide Someone."
		},
		{
			property: "og:type",
			content: "article"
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
