import { l as createServerFn } from "./createServerFn-KrrusCJ9.mjs";
import { l as string, n as array, o as number, r as boolean, s as object, t as _enum } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-DR-7WL34.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.functions-D_lkpYDY.js
var uuid = string().uuid();
var profileSchema = object({
	fullName: string().trim().min(2).max(80),
	university: string().trim().max(120),
	department: string().trim().max(120),
	academicYear: string().trim().max(80),
	bio: string().trim().max(500),
	interests: array(string().trim().min(1).max(60)).max(12),
	avatarRef: string().max(2048).nullable()
});
var getPublicDonationInfo_createServerFn_handler = createServerRpc({
	id: "0d91123ba8250e441a4fe18436dc3700b31ee98e3e5547376d2ac08d500ccb7b",
	name: "getPublicDonationInfo",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getPublicDonationInfo.__executeServer(opts));
var getPublicDonationInfo = createServerFn({ method: "GET" }).handler(getPublicDonationInfo_createServerFn_handler, async () => {
	const { getPublicAppDonationInfo } = await import("./app-data.server-CLeORtF5.mjs");
	return getPublicAppDonationInfo();
});
var getPublicBanners_createServerFn_handler = createServerRpc({
	id: "216ee4edf05072e2debb670ff2f19c246f37f67c48ed79a42b85dc2ee87dd8c6",
	name: "getPublicBanners",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getPublicBanners.__executeServer(opts));
var getPublicBanners = createServerFn({ method: "GET" }).handler(getPublicBanners_createServerFn_handler, async () => {
	const { getPublicAppBanners } = await import("./app-data.server-CLeORtF5.mjs");
	return getPublicAppBanners();
});
var getMyDrafts_createServerFn_handler = createServerRpc({
	id: "a5755b069505f771abc9eda1c9a2509844f0b57df78f90537a12dda553a94137",
	name: "getMyDrafts",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getMyDrafts.__executeServer(opts));
var getMyDrafts = createServerFn({ method: "GET" }).handler(getMyDrafts_createServerFn_handler, async () => {
	const { getAppDrafts } = await import("./app-data.server-CLeORtF5.mjs");
	return getAppDrafts();
});
var getMyBookmarks_createServerFn_handler = createServerRpc({
	id: "4abfe22c394027fa46de169fbe827277fb906209fb47fada09f6626158875ab0",
	name: "getMyBookmarks",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getMyBookmarks.__executeServer(opts));
var getMyBookmarks = createServerFn({ method: "GET" }).handler(getMyBookmarks_createServerFn_handler, async () => {
	const { getAppBookmarks } = await import("./app-data.server-CLeORtF5.mjs");
	return getAppBookmarks();
});
var getOwnedPost_createServerFn_handler = createServerRpc({
	id: "c5e63de19c1d9e274f85ec082483a21d1ec3155c85c65340aa836c8e76ad5a1d",
	name: "getOwnedPost",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getOwnedPost.__executeServer(opts));
var getOwnedPost = createServerFn({ method: "GET" }).validator((input) => object({ postId: uuid }).parse(input)).handler(getOwnedPost_createServerFn_handler, async ({ data }) => {
	const { getOwnedAppPost } = await import("./app-data.server-CLeORtF5.mjs");
	return getOwnedAppPost(data.postId);
});
var getMyInteractions_createServerFn_handler = createServerRpc({
	id: "ea9d765872f681f8df7c8fa62dab0ba5261b5f6347e7168ba673acd4ca5203bd",
	name: "getMyInteractions",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getMyInteractions.__executeServer(opts));
var getMyInteractions = createServerFn({ method: "GET" }).validator((input) => object({ postId: uuid }).parse(input)).handler(getMyInteractions_createServerFn_handler, async ({ data }) => {
	const { getAppInteractions } = await import("./app-data.server-CLeORtF5.mjs");
	return getAppInteractions(data.postId);
});
var togglePostInteraction_createServerFn_handler = createServerRpc({
	id: "064bfd07384a888384782af934d147d22cbffb51d8fdef6e5283a6dee2e3c18d",
	name: "togglePostInteraction",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => togglePostInteraction.__executeServer(opts));
var togglePostInteraction = createServerFn({ method: "POST" }).validator((input) => object({
	postId: uuid,
	kind: _enum(["like", "bookmark"])
}).parse(input)).handler(togglePostInteraction_createServerFn_handler, async ({ data }) => {
	const { toggleAppInteraction } = await import("./app-data.server-CLeORtF5.mjs");
	return toggleAppInteraction(data.postId, data.kind);
});
var getMyNotifications_createServerFn_handler = createServerRpc({
	id: "d75710b9ab0bb5d95ff3e6f36cbb999107f844a4982172c7d55d4860d7a0fafe",
	name: "getMyNotifications",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getMyNotifications.__executeServer(opts));
var getMyNotifications = createServerFn({ method: "GET" }).handler(getMyNotifications_createServerFn_handler, async () => {
	const { getAppNotifications } = await import("./app-data.server-CLeORtF5.mjs");
	return getAppNotifications();
});
var markMyNotificationsRead_createServerFn_handler = createServerRpc({
	id: "96affa427efc346bc89faec86d99840b4602d31fde0c84b5464863dd428b6380",
	name: "markMyNotificationsRead",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => markMyNotificationsRead.__executeServer(opts));
var markMyNotificationsRead = createServerFn({ method: "POST" }).handler(markMyNotificationsRead_createServerFn_handler, async () => {
	const { markAppNotificationsRead } = await import("./app-data.server-CLeORtF5.mjs");
	return markAppNotificationsRead();
});
var getMyUnreadCount_createServerFn_handler = createServerRpc({
	id: "95dc050c6ea5cf7e8d74343c315a94d238b5cfa2dcaedfd5bafbb79143ba705d",
	name: "getMyUnreadCount",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getMyUnreadCount.__executeServer(opts));
var getMyUnreadCount = createServerFn({ method: "GET" }).handler(getMyUnreadCount_createServerFn_handler, async () => {
	const { getAppUnreadCount } = await import("./app-data.server-CLeORtF5.mjs");
	return getAppUnreadCount();
});
var addComment_createServerFn_handler = createServerRpc({
	id: "dc9275d28e312eb52d6b0f7e0269c38d9116f1c64ac1569e412f60ae31c350f6",
	name: "addComment",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => addComment.__executeServer(opts));
var addComment = createServerFn({ method: "POST" }).validator((input) => object({
	postId: uuid,
	body: string().trim().min(1).max(4e3),
	parentId: uuid.nullable()
}).parse(input)).handler(addComment_createServerFn_handler, async ({ data }) => {
	const { addAppComment } = await import("./app-data.server-CLeORtF5.mjs");
	return addAppComment(data);
});
var deleteComment_createServerFn_handler = createServerRpc({
	id: "fe20ee644491ebe821f7ae62a888c9d8b685b1e7e32557b78a920637754a9d0b",
	name: "deleteComment",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => deleteComment.__executeServer(opts));
var deleteComment = createServerFn({ method: "POST" }).validator((input) => object({ commentId: uuid }).parse(input)).handler(deleteComment_createServerFn_handler, async ({ data }) => {
	const { deleteAppComment } = await import("./app-data.server-CLeORtF5.mjs");
	return deleteAppComment(data.commentId);
});
var saveMyProfile_createServerFn_handler = createServerRpc({
	id: "596e3d00e47ba184aba93d9fd683d9502b8842086329340c2d598c83eb4c6ea1",
	name: "saveMyProfile",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => saveMyProfile.__executeServer(opts));
var saveMyProfile = createServerFn({ method: "POST" }).validator((input) => profileSchema.parse(input)).handler(saveMyProfile_createServerFn_handler, async ({ data }) => {
	const { saveAppProfile } = await import("./app-data.server-CLeORtF5.mjs");
	return saveAppProfile(data);
});
var createSignedUpload_createServerFn_handler = createServerRpc({
	id: "9480aa7a6a39a0458a35392bdd95eea52945dd32556c3d9fd79d832cc3ddcec4",
	name: "createSignedUpload",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => createSignedUpload.__executeServer(opts));
var createSignedUpload = createServerFn({ method: "POST" }).validator((input) => object({
	bucket: _enum(["avatars", "post-images"]),
	fileName: string().min(1).max(255),
	contentType: string().min(1).max(120),
	size: number().int().positive()
}).parse(input)).handler(createSignedUpload_createServerFn_handler, async ({ data }) => {
	const { createAppSignedUpload } = await import("./app-data.server-CLeORtF5.mjs");
	return createAppSignedUpload(data);
});
var getMediaSignedUrl_createServerFn_handler = createServerRpc({
	id: "5761a31b50b1557ce6f69b7c14107740735b30938c88e663ecb86fd7bc28a3f1",
	name: "getMediaSignedUrl",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => getMediaSignedUrl.__executeServer(opts));
var getMediaSignedUrl = createServerFn({ method: "GET" }).validator((input) => object({ ref: string().min(1).max(2048) }).parse(input)).handler(getMediaSignedUrl_createServerFn_handler, async ({ data }) => {
	const { getAppMediaSignedUrl } = await import("./app-data.server-CLeORtF5.mjs");
	return getAppMediaSignedUrl(data.ref);
});
var savePostText_createServerFn_handler = createServerRpc({
	id: "e49ef9af3c93f605d6bc792d14e1a494b2a548e87b9b9b38bd4d356071cac04a",
	name: "savePostText",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => savePostText.__executeServer(opts));
var savePostText = createServerFn({ method: "POST" }).validator((input) => object({
	postId: uuid.optional(),
	title: string().trim().min(4).max(200),
	body: string().max(6e4),
	category: string().trim().min(1).max(100),
	tags: array(string().trim().min(1).max(40)).max(10),
	status: _enum(["draft", "published"]),
	youtubeUrl: string().url().max(2048).nullable(),
	youtubeId: string().regex(/^[A-Za-z0-9_-]{11}$/).nullable(),
	audioTitle: string().trim().max(150).nullable(),
	notifyOnUpdate: boolean().optional()
}).parse(input)).handler(savePostText_createServerFn_handler, async ({ data }) => {
	const { saveAppPostText } = await import("./app-data.server-CLeORtF5.mjs");
	return saveAppPostText(data);
});
var addPostMedia_createServerFn_handler = createServerRpc({
	id: "43ddf0dff0b97953e0991163cd9c253774eddac1616630e5074aa83a0a09b6a4",
	name: "addPostMedia",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => addPostMedia.__executeServer(opts));
var addPostMedia = createServerFn({ method: "POST" }).validator((input) => object({
	postId: uuid,
	kind: _enum(["image"]),
	bucket: _enum(["post-images"]),
	path: string().min(1).max(1024),
	ref: string().min(1).max(2048),
	caption: string().trim().max(200).nullable(),
	position: number().int().min(0).max(10)
}).parse(input)).handler(addPostMedia_createServerFn_handler, async ({ data }) => {
	const { addAppPostMedia } = await import("./app-data.server-CLeORtF5.mjs");
	return addAppPostMedia(data);
});
var updatePostMedia_createServerFn_handler = createServerRpc({
	id: "1626a0bc88107619b1ec83c16a804b57ce7b32871695c990c637daa85e73bfca",
	name: "updatePostMedia",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => updatePostMedia.__executeServer(opts));
var updatePostMedia = createServerFn({ method: "POST" }).validator((input) => object({
	mediaId: uuid,
	caption: string().trim().max(200).nullable(),
	position: number().int().min(0).max(10)
}).parse(input)).handler(updatePostMedia_createServerFn_handler, async ({ data }) => {
	const { updateAppPostMedia } = await import("./app-data.server-CLeORtF5.mjs");
	return updateAppPostMedia(data);
});
var removePostMedia_createServerFn_handler = createServerRpc({
	id: "efbcbb9151791f4d7454935fbcce41d59f364cd1baef0d4c26896292f3f85231",
	name: "removePostMedia",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => removePostMedia.__executeServer(opts));
var removePostMedia = createServerFn({ method: "POST" }).validator((input) => object({ mediaId: uuid }).parse(input)).handler(removePostMedia_createServerFn_handler, async ({ data }) => {
	const { removeAppPostMedia } = await import("./app-data.server-CLeORtF5.mjs");
	return removeAppPostMedia(data.mediaId);
});
var deletePost_createServerFn_handler = createServerRpc({
	id: "565f321d60cda4578b328277aabefca453e9fbedb0da4440c01655f8907bb728",
	name: "deletePost",
	filename: "../frontend/src/lib/app.functions.ts"
}, (opts) => deletePost.__executeServer(opts));
var deletePost = createServerFn({ method: "POST" }).validator((input) => object({ postId: uuid }).parse(input)).handler(deletePost_createServerFn_handler, async ({ data }) => {
	const { deleteAppPost } = await import("./app-data.server-CLeORtF5.mjs");
	return deleteAppPost(data.postId);
});
//#endregion
export { addComment_createServerFn_handler, addPostMedia_createServerFn_handler, createSignedUpload_createServerFn_handler, deleteComment_createServerFn_handler, deletePost_createServerFn_handler, getMediaSignedUrl_createServerFn_handler, getMyBookmarks_createServerFn_handler, getMyDrafts_createServerFn_handler, getMyInteractions_createServerFn_handler, getMyNotifications_createServerFn_handler, getMyUnreadCount_createServerFn_handler, getOwnedPost_createServerFn_handler, getPublicBanners_createServerFn_handler, getPublicDonationInfo_createServerFn_handler, markMyNotificationsRead_createServerFn_handler, removePostMedia_createServerFn_handler, saveMyProfile_createServerFn_handler, savePostText_createServerFn_handler, togglePostInteraction_createServerFn_handler, updatePostMedia_createServerFn_handler };
