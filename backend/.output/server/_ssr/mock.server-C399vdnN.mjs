import { r as __exportAll$1 } from "../_runtime.mjs";
import { randomUUID } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/rolldown-runtime-D7D4PA-g.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/mock.server-C399vdnN.js
var mock_server_C399vdnN_exports = /* @__PURE__ */ __exportAll$1({
	n: () => mock_server_exports,
	t: () => createMockSupabaseAdminClient
});
var mock_server_exports = /* @__PURE__ */ __exportAll({
	createMockSignedUploadUrl: () => createMockSignedUploadUrl,
	createMockSupabaseAdminClient: () => createMockSupabaseAdminClient,
	executeMockQuery: () => executeMockQuery,
	executeMockRpc: () => executeMockRpc,
	getMockStoredFile: () => getMockStoredFile,
	removeMockStoredFiles: () => removeMockStoredFiles,
	saveMockUploadedFile: () => saveMockUploadedFile
});
var GLOBAL_STORE_KEY = "__JAG_MOCK_DB__";
function createSeedDb() {
	const author1 = "00000000-0000-4000-8000-000000000101";
	const author2 = "00000000-0000-4000-8000-000000000102";
	const author3 = "00000000-0000-4000-8000-000000000103";
	const post1 = "00000000-0000-4000-8000-000000000201";
	const post2 = "00000000-0000-4000-8000-000000000202";
	const post3 = "00000000-0000-4000-8000-000000000203";
	const post4 = "00000000-0000-4000-8000-000000000204";
	const now = Date.now();
	const daysAgo = (d) => (/* @__PURE__ */ new Date(now - d * 864e5)).toISOString();
	return {
		app_users: [
			{
				id: author1,
				phone: "+251911000101",
				password_hash: null,
				must_change_password: false,
				created_at: daysAgo(30)
			},
			{
				id: author2,
				phone: "+251911000102",
				password_hash: null,
				must_change_password: false,
				created_at: daysAgo(25)
			},
			{
				id: author3,
				phone: "+251911000103",
				password_hash: null,
				must_change_password: false,
				created_at: daysAgo(20)
			}
		],
		app_sessions: [],
		app_auth_rate_limits: [],
		profiles: [
			{
				id: author1,
				full_name: "Abdisa Tadesse",
				avatar_url: null,
				bio: "4th year Software Engineering student at Haramaya University. Happy to share study routines and freshman survival lessons.",
				university: "Haramaya University",
				department: "Software Engineering",
				academic_year: "4th year",
				interests: [
					"Coding",
					"Mentorship",
					"Study Habits"
				],
				onboarded: true,
				created_at: daysAgo(30)
			},
			{
				id: author2,
				full_name: "Chaltu Bekele",
				avatar_url: null,
				bio: "Medical student sharing honest stories about balancing clinical rotations, library nights, and campus friendships.",
				university: "Haramaya University",
				department: "Medicine",
				academic_year: "3rd year",
				interests: [
					"Medicine",
					"Time Management",
					"Campus Life"
				],
				onboarded: true,
				created_at: daysAgo(25)
			},
			{
				id: author3,
				full_name: "Bonsa Gemechu",
				avatar_url: null,
				bio: "Agricultural Economics graduate & JAG mentor. Helping incoming students pick departments and find scholarships.",
				university: "Haramaya University",
				department: "Agricultural Economics",
				academic_year: "Graduate",
				interests: [
					"Scholarships",
					"Leadership",
					"Writing"
				],
				onboarded: true,
				created_at: daysAgo(20)
			}
		],
		user_roles: [
			{
				id: randomUUID(),
				user_id: author1,
				role: "user"
			},
			{
				id: randomUUID(),
				user_id: author2,
				role: "user"
			},
			{
				id: randomUUID(),
				user_id: author3,
				role: "user"
			}
		],
		posts: [
			{
				id: post1,
				author_id: author1,
				sample_author: null,
				is_sample: false,
				title: "How I Turned My First-Year Struggles Into a 3.8 GPA",
				body: "<p>My first semester at Haramaya Main Campus felt overwhelming. Everything moved faster than high school, and my first mid-exam results shook my confidence.</p><p>Three small changes changed everything: forming a 3-person library study group after dinner, reviewing lecture slides the same evening, and asking senior students for past exam formats early.</p><p>If you feel behind right now, don't isolate yourself. Talk to someone who has walked that path.</p>",
				category: "First-Year Experience",
				tags: [
					"freshman",
					"gpa",
					"haramaya",
					"study-tips"
				],
				status: "published",
				youtube_url: null,
				youtube_id: null,
				audio_title: null,
				featured: true,
				view_count: 148,
				created_at: daysAgo(7),
				updated_at: daysAgo(7)
			},
			{
				id: post2,
				author_id: author2,
				sample_author: null,
				is_sample: false,
				title: "Dorm Life & Making Real Friends Without Losing Focus",
				body: "<p>Living in a shared dorm teaches patience and communication. Set quiet study hours kindly with your roommates in week one, and keep your mornings predictable.</p><p>The best part of campus isn't just grades — it's the community that carries you through tough exam weeks.</p>",
				category: "Campus Life",
				tags: [
					"dorm",
					"community",
					"balance"
				],
				status: "published",
				youtube_url: null,
				youtube_id: null,
				audio_title: null,
				featured: true,
				view_count: 96,
				created_at: daysAgo(5),
				updated_at: daysAgo(5)
			},
			{
				id: post3,
				author_id: author3,
				sample_author: null,
				is_sample: false,
				title: "Choosing Your Department: Look Beyond Hype",
				body: "<p>Before picking a department after freshman year, shadow seniors for one afternoon, look at the actual third-year syllabus, and think about what kind of problems you enjoy solving daily.</p>",
				category: "Department Selection",
				tags: [
					"department",
					"advice",
					"career"
				],
				status: "published",
				youtube_url: null,
				youtube_id: null,
				audio_title: null,
				featured: false,
				view_count: 74,
				created_at: daysAgo(3),
				updated_at: daysAgo(3)
			},
			{
				id: post4,
				author_id: author1,
				sample_author: null,
				is_sample: false,
				title: "Building Your First Coding Portfolio on Campus Wi-Fi",
				body: "<p>You don't need expensive hardware to start building real projects. Start by solving one small campus problem, keep notes offline when Wi-Fi drops, and collaborate with peers in the engineering block.</p>",
				category: "Technology and Learning",
				tags: [
					"coding",
					"portfolio",
					"projects"
				],
				status: "published",
				youtube_url: null,
				youtube_id: null,
				audio_title: null,
				featured: false,
				view_count: 61,
				created_at: daysAgo(1),
				updated_at: daysAgo(1)
			}
		],
		post_media: [],
		likes: [
			{
				user_id: author2,
				post_id: post1,
				created_at: daysAgo(6)
			},
			{
				user_id: author3,
				post_id: post1,
				created_at: daysAgo(5)
			},
			{
				user_id: author1,
				post_id: post2,
				created_at: daysAgo(4)
			}
		],
		bookmarks: [],
		comments: [{
			id: randomUUID(),
			post_id: post1,
			author_id: author2,
			parent_id: null,
			body: "Reviewing slides the same evening really works. Great advice for incoming first-year students!",
			created_at: daysAgo(6)
		}],
		follows: [{
			follower_id: author2,
			following_id: author1,
			created_at: daysAgo(6)
		}],
		notifications: [],
		semesters: [],
		system_bootstrap_locks: [],
		telegram_subscribers: [],
		telegram_link_tokens: [],
		payment_declarations: [],
		payment_verification_logs: [],
		telegram_reminder_deliveries: [],
		telegram_notification_outbox: [],
		telegram_post_deliveries: [],
		telegram_webhook_events: [],
		storage: /* @__PURE__ */ new Map(),
		uploadTokens: /* @__PURE__ */ new Map()
	};
}
function getDb() {
	const g = globalThis;
	if (!g[GLOBAL_STORE_KEY]) g[GLOBAL_STORE_KEY] = createSeedDb();
	return g[GLOBAL_STORE_KEY];
}
function getTableRows(db, table) {
	switch (table) {
		case "app_users": return db.app_users;
		case "app_sessions": return db.app_sessions;
		case "app_auth_rate_limits": return db.app_auth_rate_limits;
		case "profiles": return db.profiles;
		case "user_roles": return db.user_roles;
		case "posts": return db.posts;
		case "post_media": return db.post_media;
		case "likes": return db.likes;
		case "bookmarks": return db.bookmarks;
		case "comments": return db.comments;
		case "follows": return db.follows;
		case "notifications": return db.notifications;
		case "semesters": return db.semesters;
		case "system_bootstrap_locks": return db.system_bootstrap_locks;
		case "telegram_subscribers": return db.telegram_subscribers;
		case "telegram_link_tokens": return db.telegram_link_tokens;
		case "payment_declarations": return db.payment_declarations;
		case "payment_verification_logs": return db.payment_verification_logs;
		case "telegram_reminder_deliveries": return db.telegram_reminder_deliveries;
		case "telegram_notification_outbox": return db.telegram_notification_outbox;
		case "telegram_post_deliveries": return db.telegram_post_deliveries;
		case "telegram_webhook_events": return db.telegram_webhook_events;
		default: return null;
	}
}
function matchesOrExpr(row, expr) {
	return expr.split(",").some((part) => {
		const firstDot = part.indexOf(".");
		if (firstDot === -1) return false;
		const col = part.slice(0, firstDot);
		const rest = part.slice(firstDot + 1);
		const secondDot = rest.indexOf(".");
		if (secondDot === -1) return false;
		const op = rest.slice(0, secondDot);
		const pattern = rest.slice(secondDot + 1);
		const val = String(row[col] ?? "").toLowerCase();
		if (op === "ilike") {
			const needle = pattern.replace(/^%+|%+$/g, "").toLowerCase();
			return val.includes(needle);
		}
		if (op === "eq") return val === pattern.toLowerCase();
		return false;
	});
}
function compareValues(a, b) {
	if (typeof a === "number" && typeof b === "number") return a - b;
	return String(a ?? "").localeCompare(String(b ?? ""));
}
function matchesFilters(row, filters) {
	return filters.every((f) => {
		if (f.type === "eq") return row[f.col] === f.val;
		if (f.type === "neq") return row[f.col] !== f.val;
		if (f.type === "is") return row[f.col] === f.val;
		if (f.type === "in") return f.val.includes(row[f.col]);
		if (f.type === "gte") return compareValues(row[f.col], f.val) >= 0;
		if (f.type === "lte") return compareValues(row[f.col], f.val) <= 0;
		return matchesOrExpr(row, f.expr);
	});
}
function hydrateRow(db, table, row, selectStr) {
	if (!selectStr || selectStr === "*") return { ...row };
	const result = { ...row };
	if (table === "posts") {
		const author = db.profiles.find((p) => p.id === row["author_id"]);
		if (selectStr.includes("author:profiles")) result["author"] = author ? {
			id: author.id,
			full_name: author.full_name,
			avatar_url: author.avatar_url,
			university: author.university,
			department: author.department
		} : null;
		if (selectStr.includes("post_media")) result["post_media"] = db.post_media.filter((m) => m.post_id === row["id"]).map((m) => ({ ...m }));
		if (selectStr.includes("likes(count)")) result["likes"] = [{ count: db.likes.filter((l) => l.post_id === row["id"]).length }];
		if (selectStr.includes("comments(count)")) result["comments"] = [{ count: db.comments.filter((c) => c.post_id === row["id"]).length }];
	} else if (table === "bookmarks" && selectStr.includes("post:posts")) {
		const post = db.posts.find((p) => p.id === row["post_id"]);
		result["post"] = post ? hydrateRow(db, "posts", post, "author:profiles!posts_author_id_fkey,post_media(*),likes(count),comments(count)") : null;
	} else if (table === "notifications") {
		if (selectStr.includes("actor:profiles")) {
			const actor = db.profiles.find((p) => p.id === row["actor_id"]);
			result["actor"] = actor ? {
				id: actor.id,
				full_name: actor.full_name,
				avatar_url: actor.avatar_url
			} : null;
		}
		if (selectStr.includes("post:posts")) {
			const post = db.posts.find((p) => p.id === row["post_id"]);
			result["post"] = post ? {
				id: post.id,
				title: post.title
			} : null;
		}
	} else if (table === "comments" && selectStr.includes("author:profiles")) {
		const author = db.profiles.find((p) => p.id === row["author_id"]);
		result["author"] = author ? {
			id: author.id,
			full_name: author.full_name,
			avatar_url: author.avatar_url
		} : null;
	} else if (table === "post_media" && selectStr.includes("post:posts")) {
		const post = db.posts.find((p) => p.id === row["post_id"]);
		if (!post && selectStr.includes("!inner")) return null;
		result["post"] = post ? {
			author_id: post.author_id,
			status: post.status
		} : null;
	}
	return result;
}
function checkUniqueConstraint(db, table, candidate, ignoreRow) {
	if (table === "telegram_subscribers") {
		if (db.telegram_subscribers.find((r) => r !== ignoreRow && r.telegram_user_id === candidate["telegram_user_id"])) return "duplicate key value violates unique constraint telegram_subscribers_telegram_user_id_key";
		if (candidate["profile_id"]) {
			if (db.telegram_subscribers.find((r) => r !== ignoreRow && r.profile_id === candidate["profile_id"])) return "duplicate key value violates unique constraint telegram_subscribers_profile_id_uidx";
		}
	} else if (table === "telegram_link_tokens") {
		if (db.telegram_link_tokens.find((r) => r !== ignoreRow && r.token_hash === candidate["token_hash"])) return "duplicate key value violates unique constraint telegram_link_tokens_pkey";
	} else if (table === "payment_declarations") {
		if (db.payment_declarations.find((r) => r !== ignoreRow && r.semester_id === candidate["semester_id"] && r.subscriber_id === candidate["subscriber_id"])) return "duplicate key value violates unique constraint payment_declarations_semester_subscriber_uidx";
	} else if (table === "telegram_notification_outbox") {
		if (db.telegram_notification_outbox.find((r) => r !== ignoreRow && r.event_key === candidate["event_key"])) return "duplicate key value violates unique constraint telegram_notification_outbox_event_key_key";
	} else if (table === "telegram_post_deliveries") {
		if (db.telegram_post_deliveries.find((r) => r !== ignoreRow && r.outbox_id === candidate["outbox_id"] && r.subscriber_id === candidate["subscriber_id"])) return "duplicate key value violates unique constraint telegram_post_deliveries_outbox_subscriber_uidx";
	} else if (table === "telegram_webhook_events") {
		if (db.telegram_webhook_events.find((r) => r !== ignoreRow && r.update_id === candidate["update_id"])) return "duplicate key value violates unique constraint telegram_webhook_events_pkey";
	} else if (table === "system_bootstrap_locks") {
		if (db.system_bootstrap_locks.find((r) => r !== ignoreRow && r.lock_key === candidate["lock_key"])) return "duplicate key value violates unique constraint system_bootstrap_locks_pkey";
	}
	return null;
}
function defaultRowForInsert(table, input) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const id = input["id"] ?? randomUUID();
	if (table === "posts") return {
		id,
		author_id: null,
		sample_author: null,
		is_sample: false,
		body: "",
		category: "Other Experiences",
		tags: [],
		status: "published",
		youtube_url: null,
		youtube_id: null,
		audio_title: null,
		featured: false,
		view_count: 0,
		created_at: now,
		updated_at: now,
		...input
	};
	if (table === "post_media") return {
		id,
		owner_id: null,
		path: null,
		caption: null,
		position: 0,
		created_at: now,
		...input
	};
	if (table === "comments") return {
		id,
		parent_id: null,
		created_at: now,
		...input
	};
	if (table === "notifications") return {
		id,
		actor_id: null,
		post_id: null,
		read: false,
		created_at: now,
		...input
	};
	if (table === "semesters") return {
		id,
		reminder_frequency_hours: 72,
		reminders_enabled: false,
		created_by: null,
		created_at: now,
		updated_at: now,
		...input
	};
	if (table === "telegram_subscribers") return {
		id,
		telegram_username: null,
		first_name: null,
		last_name: null,
		profile_id: null,
		is_active: true,
		bot_blocked: false,
		last_interaction_at: now,
		created_at: now,
		updated_at: now,
		...input
	};
	if (table === "telegram_link_tokens") return {
		used_at: null,
		created_at: now,
		...input
	};
	if (table === "payment_declarations") return {
		id,
		profile_id: null,
		declared_at: null,
		verified_at: null,
		verified_by: null,
		verification_note: null,
		created_at: now,
		updated_at: now,
		...input
	};
	if (table === "payment_verification_logs") return {
		id,
		actor_profile_id: null,
		note: null,
		created_at: now,
		...input
	};
	if (table === "telegram_reminder_deliveries") return {
		id,
		telegram_message_id: null,
		error_message: null,
		sent_at: now,
		...input
	};
	if (table === "telegram_notification_outbox") return {
		id,
		post_id: null,
		payload: {},
		status: "PENDING",
		attempt_count: 0,
		max_attempts: 5,
		next_attempt_at: now,
		last_error: null,
		processed_at: null,
		created_at: now,
		updated_at: now,
		...input
	};
	if (table === "telegram_post_deliveries") return {
		id,
		telegram_message_id: null,
		error_message: null,
		sent_at: now,
		...input
	};
	if (table === "telegram_webhook_events") return {
		telegram_user_id: null,
		received_at: now,
		...input
	};
	if (table === "system_bootstrap_locks") return {
		completed_by: null,
		completed_at: now,
		...input
	};
	if (table === "app_sessions" || table === "likes" || table === "bookmarks" || table === "follows") return {
		created_at: now,
		...input
	};
	return {
		id,
		created_at: now,
		...input
	};
}
function applyInsertSideEffects(db, table, row) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	if (table === "likes") {
		const post = db.posts.find((p) => p.id === row["post_id"]);
		const actorId = row["user_id"];
		if (post?.author_id && post.author_id !== actorId) db.notifications.push({
			id: randomUUID(),
			user_id: post.author_id,
			actor_id: actorId,
			type: "like",
			post_id: post.id,
			read: false,
			created_at: now
		});
	} else if (table === "comments") {
		const postId = row["post_id"];
		const actorId = row["author_id"];
		const parentId = row["parent_id"];
		let targetId = null;
		let notifType = "comment";
		if (parentId) {
			targetId = db.comments.find((c) => c.id === parentId)?.author_id ?? null;
			notifType = "reply";
		} else targetId = db.posts.find((p) => p.id === postId)?.author_id ?? null;
		if (targetId && targetId !== actorId) db.notifications.push({
			id: randomUUID(),
			user_id: targetId,
			actor_id: actorId,
			type: notifType,
			post_id: postId,
			read: false,
			created_at: now
		});
	} else if (table === "follows") {
		const targetId = row["following_id"];
		const actorId = row["follower_id"];
		if (targetId && targetId !== actorId) db.notifications.push({
			id: randomUUID(),
			user_id: targetId,
			actor_id: actorId,
			type: "follow",
			post_id: null,
			read: false,
			created_at: now
		});
	}
}
function executeMockQuery(query) {
	const db = getDb();
	const rows = getTableRows(db, query.table);
	if (!rows) return {
		data: null,
		error: { message: `Unknown table: ${query.table}` }
	};
	const filters = query.filters ?? [];
	if (query.op === "select") {
		let matched = rows.filter((r) => matchesFilters(r, filters));
		if (query.order) {
			const { col, ascending } = query.order;
			matched = [...matched].sort((a, b) => {
				const cmp = compareValues(a[col], b[col]);
				return ascending ? cmp : -cmp;
			});
		}
		const hydrated = matched.map((r) => hydrateRow(db, query.table, r, query.selectStr)).filter((r) => r !== null);
		const totalCount = hydrated.length;
		if (query.selectOpts?.head) return {
			data: null,
			count: totalCount,
			error: null
		};
		const limited = typeof query.limit === "number" ? hydrated.slice(0, query.limit) : hydrated;
		if (query.singleMode === "maybeSingle") return {
			data: limited[0] ?? null,
			count: totalCount,
			error: null
		};
		if (query.singleMode === "single") {
			if (!limited[0]) return {
				data: null,
				error: {
					message: "Row not found",
					code: "PGRST116"
				}
			};
			return {
				data: limited[0],
				count: totalCount,
				error: null
			};
		}
		return {
			data: limited,
			count: totalCount,
			error: null
		};
	}
	if (query.op === "insert") {
		const items = Array.isArray(query.payload) ? query.payload : [query.payload];
		const inserted = [];
		for (const item of items) {
			const row = defaultRowForInsert(query.table, item);
			const uniqueError = checkUniqueConstraint(db, query.table, row);
			if (uniqueError) return {
				data: null,
				error: {
					message: uniqueError,
					code: "23505"
				}
			};
			rows.push(row);
			applyInsertSideEffects(db, query.table, row);
			const hydrated = hydrateRow(db, query.table, row, query.selectStr);
			if (hydrated) inserted.push(hydrated);
		}
		if (query.singleMode === "single") return {
			data: inserted[0] ?? null,
			error: null
		};
		if (query.singleMode === "maybeSingle") return {
			data: inserted[0] ?? null,
			error: null
		};
		return {
			data: query.selectStr ? inserted : null,
			error: null
		};
	}
	if (query.op === "update") {
		const patch = query.payload ?? {};
		const updated = [];
		for (const row of rows) if (matchesFilters(row, filters)) {
			const candidate = {
				...row,
				...patch
			};
			const uniqueError = checkUniqueConstraint(db, query.table, candidate, row);
			if (uniqueError) return {
				data: null,
				error: {
					message: uniqueError,
					code: "23505"
				}
			};
			Object.assign(row, patch);
			const hydrated = hydrateRow(db, query.table, row, query.selectStr);
			if (hydrated) updated.push(hydrated);
		}
		if (query.singleMode === "maybeSingle") return {
			data: updated[0] ?? null,
			error: null
		};
		if (query.singleMode === "single") {
			if (!updated[0]) return {
				data: null,
				error: {
					message: "Row not found",
					code: "PGRST116"
				}
			};
			return {
				data: updated[0],
				error: null
			};
		}
		return {
			data: query.selectStr ? updated : null,
			error: null
		};
	}
	const removedIds = [];
	for (let i = rows.length - 1; i >= 0; i -= 1) {
		const row = rows[i];
		if (row && matchesFilters(row, filters)) {
			if (typeof row["id"] === "string") removedIds.push(row["id"]);
			rows.splice(i, 1);
		}
	}
	if (query.table === "posts" && removedIds.length) {
		const idSet = new Set(removedIds);
		db.post_media = db.post_media.filter((m) => !idSet.has(m.post_id));
		db.likes = db.likes.filter((l) => !idSet.has(l.post_id));
		db.bookmarks = db.bookmarks.filter((b) => !idSet.has(b.post_id));
		db.comments = db.comments.filter((c) => !idSet.has(c.post_id));
		db.notifications = db.notifications.filter((n) => !n.post_id || !idSet.has(n.post_id));
		db.telegram_notification_outbox = db.telegram_notification_outbox.filter((o) => !o.post_id || !idSet.has(o.post_id));
		db.telegram_post_deliveries = db.telegram_post_deliveries.filter((d) => !idSet.has(d.post_id));
	}
	if (query.table === "semesters" && removedIds.length) {
		const idSet = new Set(removedIds);
		db.payment_declarations = db.payment_declarations.filter((p) => !idSet.has(p.semester_id));
		db.payment_verification_logs = db.payment_verification_logs.filter((l) => !idSet.has(l.semester_id));
		db.telegram_reminder_deliveries = db.telegram_reminder_deliveries.filter((d) => !idSet.has(d.semester_id));
	}
	if (query.table === "comments" && removedIds.length) {
		const idSet = new Set(removedIds);
		db.comments = db.comments.filter((c) => !c.parent_id || !idSet.has(c.parent_id));
	}
	return {
		data: null,
		error: null
	};
}
function executeMockRpc(fn, args = {}) {
	const db = getDb();
	if (fn === "consume_app_auth_attempt") {
		const keyHash = String(args["_key_hash"] ?? "");
		const limit = Number(args["_limit"] ?? 10);
		const windowSeconds = Number(args["_window_seconds"] ?? 900);
		const nowMs = Date.now();
		const existing = db.app_auth_rate_limits.find((r) => r.key_hash === keyHash);
		if (!existing || Date.parse(existing.window_started_at) <= nowMs - windowSeconds * 1e3) {
			if (existing) {
				existing.attempt_count = 1;
				existing.window_started_at = new Date(nowMs).toISOString();
			} else db.app_auth_rate_limits.push({
				key_hash: keyHash,
				window_started_at: new Date(nowMs).toISOString(),
				attempt_count: 1
			});
			return {
				data: 1 <= limit,
				error: null
			};
		}
		existing.attempt_count += 1;
		return {
			data: existing.attempt_count <= limit,
			error: null
		};
	}
	if (fn === "create_app_account") {
		const phone = String(args["_phone"] ?? "");
		const fullName = String(args["_full_name"] ?? "");
		const passwordHash = String(args["_password_hash"] ?? "");
		const tokenHash = String(args["_token_hash"] ?? "");
		const expiresAt = String(args["_expires_at"] ?? "");
		const existing = db.app_users.find((u) => u.phone === phone);
		if (existing && existing.password_hash !== null) return {
			data: null,
			error: {
				message: "Phone number already registered",
				code: "23505"
			}
		};
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const userId = existing ? existing.id : randomUUID();
		if (existing) {
			existing.password_hash = passwordHash;
			existing.must_change_password = false;
		} else db.app_users.push({
			id: userId,
			phone,
			password_hash: passwordHash,
			must_change_password: false,
			created_at: now
		});
		const profile = db.profiles.find((p) => p.id === userId);
		if (profile) profile.full_name = fullName;
		else db.profiles.push({
			id: userId,
			full_name: fullName,
			avatar_url: null,
			bio: null,
			university: "Haramaya University",
			department: null,
			academic_year: null,
			interests: [],
			onboarded: false,
			created_at: now
		});
		if (!db.user_roles.some((r) => r.user_id === userId && r.role === "user")) db.user_roles.push({
			id: randomUUID(),
			user_id: userId,
			role: "user"
		});
		db.app_sessions.push({
			token_hash: tokenHash,
			user_id: userId,
			expires_at: expiresAt,
			created_at: now
		});
		return {
			data: userId,
			error: null
		};
	}
	if (fn === "increment_view") {
		const postId = String(args["_post_id"] ?? "");
		const post = db.posts.find((p) => p.id === postId && p.status === "published");
		if (post) post.view_count += 1;
		return {
			data: null,
			error: null
		};
	}
	return {
		data: null,
		error: { message: `Unknown RPC: ${fn}` }
	};
}
function createMockSignedUploadUrl(bucket, path) {
	const db = getDb();
	const token = randomUUID();
	db.uploadTokens.set(`${bucket}/${path}`, token);
	return {
		data: {
			path,
			token
		},
		error: null
	};
}
function saveMockUploadedFile(bucket, path, token, bytes, contentType) {
	const db = getDb();
	const key = `${bucket}/${path}`;
	const expected = db.uploadTokens.get(key);
	if (!expected || expected !== token) return { error: { message: "Invalid or expired upload token." } };
	db.uploadTokens.delete(key);
	db.storage.set(key, {
		bytes,
		contentType
	});
	return { error: null };
}
function getMockStoredFile(bucket, path) {
	return getDb().storage.get(`${bucket}/${path}`) ?? null;
}
function removeMockStoredFiles(bucket, paths) {
	const db = getDb();
	for (const p of paths) db.storage.delete(`${bucket}/${p}`);
	return {
		data: [],
		error: null
	};
}
function createBuilder(table) {
	const state = {
		table,
		op: "select",
		filters: []
	};
	const run = async () => executeMockQuery(state);
	const builder = {
		select(selectStr, selectOpts) {
			if (state.op === "select") {
				state.selectStr = selectStr;
				state.selectOpts = selectOpts;
			} else state.selectStr = selectStr ?? "*";
			return builder;
		},
		insert(payload) {
			state.op = "insert";
			state.payload = payload;
			return builder;
		},
		update(payload) {
			state.op = "update";
			state.payload = payload;
			return builder;
		},
		delete() {
			state.op = "delete";
			return builder;
		},
		eq(col, val) {
			state.filters = [...state.filters ?? [], {
				type: "eq",
				col,
				val
			}];
			return builder;
		},
		neq(col, val) {
			state.filters = [...state.filters ?? [], {
				type: "neq",
				col,
				val
			}];
			return builder;
		},
		gte(col, val) {
			state.filters = [...state.filters ?? [], {
				type: "gte",
				col,
				val
			}];
			return builder;
		},
		lte(col, val) {
			state.filters = [...state.filters ?? [], {
				type: "lte",
				col,
				val
			}];
			return builder;
		},
		is(col, val) {
			state.filters = [...state.filters ?? [], {
				type: "is",
				col,
				val
			}];
			return builder;
		},
		in(col, val) {
			state.filters = [...state.filters ?? [], {
				type: "in",
				col,
				val
			}];
			return builder;
		},
		or(expr) {
			state.filters = [...state.filters ?? [], {
				type: "or",
				expr
			}];
			return builder;
		},
		order(col, opts) {
			state.order = {
				col,
				ascending: opts?.ascending ?? true
			};
			return builder;
		},
		limit(n) {
			state.limit = n;
			return builder;
		},
		maybeSingle() {
			state.singleMode = "maybeSingle";
			return run();
		},
		single() {
			state.singleMode = "single";
			return run();
		},
		then(onfulfilled, onrejected) {
			return run().then(onfulfilled, onrejected);
		}
	};
	return builder;
}
function createMockSupabaseAdminClient() {
	return {
		from(table) {
			return createBuilder(table);
		},
		rpc(fn, args) {
			return Promise.resolve(executeMockRpc(fn, args));
		},
		storage: { from(bucket) {
			return {
				async createSignedUploadUrl(path, _opts) {
					return createMockSignedUploadUrl(bucket, path);
				},
				async createSignedUrl(path, _expiresIn) {
					const blob = getMockStoredFile(bucket, path);
					if (!blob) return {
						data: { signedUrl: "" },
						error: { message: "Stored file not found." }
					};
					const b64 = Buffer.from(blob.bytes).toString("base64");
					return {
						data: { signedUrl: `data:${blob.contentType};base64,${b64}` },
						error: null
					};
				},
				async remove(paths) {
					return removeMockStoredFiles(bucket, paths);
				}
			};
		} }
	};
}
//#endregion
export { mock_server_C399vdnN_exports as n, __exportAll as r, createMockSupabaseAdminClient as t };
