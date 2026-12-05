import { l as lazyRouteComponent, u as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile._id-DVmE8npn.js
var $$splitComponentImporter = () => import("./profile._id-Cf6sv83G.mjs");
var Route = createFileRoute("/profile/$id")({
	head: () => ({ meta: [
		{ title: "Student profile — JAG" },
		{
			name: "description",
			content: "See this student's experiences on JAG."
		},
		{
			property: "og:title",
			content: "Student profile — JAG"
		},
		{
			property: "og:description",
			content: "Experiences shared on JAG."
		},
		{
			property: "og:type",
			content: "profile"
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
