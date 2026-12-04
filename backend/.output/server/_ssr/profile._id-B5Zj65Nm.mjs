import { c as lazyRouteComponent, l as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile._id-B5Zj65Nm.js
var $$splitComponentImporter = () => import("./profile._id-BIJZV47Y.mjs");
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
