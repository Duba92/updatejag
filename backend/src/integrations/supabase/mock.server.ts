import { randomUUID } from "node:crypto";

type AppRole = "admin" | "moderator" | "user";
type PaymentStatus = "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";
type DeliveryStatus = "SENT" | "FAILED" | "BLOCKED";

type AppUserRow = {
  id: string;
  phone: string | null;
  password_hash: string | null;
  must_change_password: boolean;
  created_at: string;
};

type AppSessionRow = {
  token_hash: string;
  user_id: string;
  expires_at: string;
  created_at: string;
};

type RateLimitRow = {
  key_hash: string;
  window_started_at: string;
  attempt_count: number;
};

type ProfileRow = {
  id: string;
  full_name: string;
  avatar_url: string | null;
  bio: string | null;
  university: string | null;
  department: string | null;
  academic_year: string | null;
  interests: string[];
  onboarded: boolean;
  created_at: string;
};

type UserRoleRow = {
  id: string;
  user_id: string;
  role: AppRole;
};

type PostRow = {
  id: string;
  author_id: string | null;
  sample_author: string | null;
  is_sample: boolean;
  title: string;
  body: string;
  category: string;
  tags: string[];
  status: "draft" | "published";
  youtube_url: string | null;
  youtube_id: string | null;
  audio_title: string | null;
  featured: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
};

type PostMediaRow = {
  id: string;
  post_id: string;
  owner_id: string | null;
  kind: string;
  url: string;
  path: string | null;
  caption: string | null;
  position: number;
  created_at: string;
};

type LikeRow = {
  user_id: string;
  post_id: string;
  created_at: string;
};

type BookmarkRow = {
  user_id: string;
  post_id: string;
  created_at: string;
};

type CommentRow = {
  id: string;
  post_id: string;
  author_id: string;
  parent_id: string | null;
  body: string;
  created_at: string;
};

type FollowRow = {
  follower_id: string;
  following_id: string;
  created_at: string;
};

type NotificationRow = {
  id: string;
  user_id: string;
  actor_id: string | null;
  type: string;
  post_id: string | null;
  read: boolean;
  created_at: string;
};

type SemesterRow = {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  contribution_amount_etb: number;
  payment_instructions: string;
  payment_account_info: string;
  reminder_frequency_hours: number;
  reminders_enabled: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

type TelegramSubscriberRow = {
  id: string;
  telegram_user_id: string;
  telegram_chat_id: string;
  telegram_username: string | null;
  first_name: string | null;
  last_name: string | null;
  profile_id: string | null;
  is_active: boolean;
  bot_blocked: boolean;
  last_interaction_at: string;
  created_at: string;
  updated_at: string;
};

type TelegramLinkTokenRow = {
  token_hash: string;
  profile_id: string;
  expires_at: string;
  used_at: string | null;
  created_at: string;
};

type PaymentDeclarationRow = {
  id: string;
  semester_id: string;
  subscriber_id: string;
  profile_id: string | null;
  status: PaymentStatus;
  amount_etb: number;
  declared_at: string | null;
  verified_at: string | null;
  verified_by: string | null;
  verification_note: string | null;
  created_at: string;
  updated_at: string;
};

type PaymentVerificationLogRow = {
  id: string;
  declaration_id: string;
  semester_id: string;
  subscriber_id: string;
  actor_profile_id: string | null;
  previous_status: PaymentStatus;
  new_status: PaymentStatus;
  note: string | null;
  created_at: string;
};

type TelegramReminderDeliveryRow = {
  id: string;
  semester_id: string;
  subscriber_id: string;
  status: DeliveryStatus;
  telegram_message_id: string | null;
  error_message: string | null;
  sent_at: string;
};

type TelegramOutboxRow = {
  id: string;
  event_key: string;
  event_type: "post_published";
  post_id: string | null;
  payload: Record<string, unknown>;
  status: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
  attempt_count: number;
  max_attempts: number;
  next_attempt_at: string;
  last_error: string | null;
  processed_at: string | null;
  created_at: string;
  updated_at: string;
};

type TelegramPostDeliveryRow = {
  id: string;
  outbox_id: string;
  post_id: string;
  subscriber_id: string;
  status: DeliveryStatus;
  telegram_message_id: string | null;
  error_message: string | null;
  sent_at: string;
};

type TelegramWebhookEventRow = {
  update_id: string;
  event_type: string;
  telegram_user_id: string | null;
  received_at: string;
};

type SystemBootstrapLockRow = {
  lock_key: string;
  completed_by: string | null;
  completed_at: string;
};

type StoredBlob = {
  bytes: Uint8Array;
  contentType: string;
};

type MockDb = {
  app_users: AppUserRow[];
  app_sessions: AppSessionRow[];
  app_auth_rate_limits: RateLimitRow[];
  profiles: ProfileRow[];
  user_roles: UserRoleRow[];
  posts: PostRow[];
  post_media: PostMediaRow[];
  likes: LikeRow[];
  bookmarks: BookmarkRow[];
  comments: CommentRow[];
  follows: FollowRow[];
  notifications: NotificationRow[];
  semesters: SemesterRow[];
  system_bootstrap_locks: SystemBootstrapLockRow[];
  telegram_subscribers: TelegramSubscriberRow[];
  telegram_link_tokens: TelegramLinkTokenRow[];
  payment_declarations: PaymentDeclarationRow[];
  payment_verification_logs: PaymentVerificationLogRow[];
  telegram_reminder_deliveries: TelegramReminderDeliveryRow[];
  telegram_notification_outbox: TelegramOutboxRow[];
  telegram_post_deliveries: TelegramPostDeliveryRow[];
  telegram_webhook_events: TelegramWebhookEventRow[];
  storage: Map<string, StoredBlob>;
  uploadTokens: Map<string, string>;
};

const GLOBAL_STORE_KEY = "__JAG_MOCK_DB__";

function createSeedDb(): MockDb {
  const author1 = "00000000-0000-4000-8000-000000000101";
  const author2 = "00000000-0000-4000-8000-000000000102";
  const author3 = "00000000-0000-4000-8000-000000000103";

  const post1 = "00000000-0000-4000-8000-000000000201";
  const post2 = "00000000-0000-4000-8000-000000000202";
  const post3 = "00000000-0000-4000-8000-000000000203";
  const post4 = "00000000-0000-4000-8000-000000000204";

  const now = Date.now();
  const daysAgo = (d: number) => new Date(now - d * 86_400_000).toISOString();

  return {
    app_users: [
      {
        id: author1,
        phone: "+251911000101",
        password_hash: null,
        must_change_password: false,
        created_at: daysAgo(30),
      },
      {
        id: author2,
        phone: "+251911000102",
        password_hash: null,
        must_change_password: false,
        created_at: daysAgo(25),
      },
      {
        id: author3,
        phone: "+251911000103",
        password_hash: null,
        must_change_password: false,
        created_at: daysAgo(20),
      },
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
        interests: ["Coding", "Mentorship", "Study Habits"],
        onboarded: true,
        created_at: daysAgo(30),
      },
      {
        id: author2,
        full_name: "Chaltu Bekele",
        avatar_url: null,
        bio: "Medical student sharing honest stories about balancing clinical rotations, library nights, and campus friendships.",
        university: "Haramaya University",
        department: "Medicine",
        academic_year: "3rd year",
        interests: ["Medicine", "Time Management", "Campus Life"],
        onboarded: true,
        created_at: daysAgo(25),
      },
      {
        id: author3,
        full_name: "Bonsa Gemechu",
        avatar_url: null,
        bio: "Agricultural Economics graduate & JAG mentor. Helping incoming students pick departments and find scholarships.",
        university: "Haramaya University",
        department: "Agricultural Economics",
        academic_year: "Graduate",
        interests: ["Scholarships", "Leadership", "Writing"],
        onboarded: true,
        created_at: daysAgo(20),
      },
    ],
    user_roles: [
      { id: randomUUID(), user_id: author1, role: "user" },
      { id: randomUUID(), user_id: author2, role: "user" },
      { id: randomUUID(), user_id: author3, role: "user" },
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
        tags: ["freshman", "gpa", "haramaya", "study-tips"],
        status: "published",
        youtube_url: null,
        youtube_id: null,
        audio_title: null,
        featured: true,
        view_count: 148,
        created_at: daysAgo(7),
        updated_at: daysAgo(7),
      },
      {
        id: post2,
        author_id: author2,
        sample_author: null,
        is_sample: false,
        title: "Dorm Life & Making Real Friends Without Losing Focus",
        body: "<p>Living in a shared dorm teaches patience and communication. Set quiet study hours kindly with your roommates in week one, and keep your mornings predictable.</p><p>The best part of campus isn't just grades — it's the community that carries you through tough exam weeks.</p>",
        category: "Campus Life",
        tags: ["dorm", "community", "balance"],
        status: "published",
        youtube_url: null,
        youtube_id: null,
        audio_title: null,
        featured: true,
        view_count: 96,
        created_at: daysAgo(5),
        updated_at: daysAgo(5),
      },
      {
        id: post3,
        author_id: author3,
        sample_author: null,
        is_sample: false,
        title: "Choosing Your Department: Look Beyond Hype",
        body: "<p>Before picking a department after freshman year, shadow seniors for one afternoon, look at the actual third-year syllabus, and think about what kind of problems you enjoy solving daily.</p>",
        category: "Department Selection",
        tags: ["department", "advice", "career"],
        status: "published",
        youtube_url: null,
        youtube_id: null,
        audio_title: null,
        featured: false,
        view_count: 74,
        created_at: daysAgo(3),
        updated_at: daysAgo(3),
      },
      {
        id: post4,
        author_id: author1,
        sample_author: null,
        is_sample: false,
        title: "Building Your First Coding Portfolio on Campus Wi-Fi",
        body: "<p>You don't need expensive hardware to start building real projects. Start by solving one small campus problem, keep notes offline when Wi-Fi drops, and collaborate with peers in the engineering block.</p>",
        category: "Technology and Learning",
        tags: ["coding", "portfolio", "projects"],
        status: "published",
        youtube_url: null,
        youtube_id: null,
        audio_title: null,
        featured: false,
        view_count: 61,
        created_at: daysAgo(1),
        updated_at: daysAgo(1),
      },
    ],
    post_media: [],
    likes: [
      { user_id: author2, post_id: post1, created_at: daysAgo(6) },
      { user_id: author3, post_id: post1, created_at: daysAgo(5) },
      { user_id: author1, post_id: post2, created_at: daysAgo(4) },
    ],
    bookmarks: [],
    comments: [
      {
        id: randomUUID(),
        post_id: post1,
        author_id: author2,
        parent_id: null,
        body: "Reviewing slides the same evening really works. Great advice for incoming first-year students!",
        created_at: daysAgo(6),
      },
    ],
    follows: [{ follower_id: author2, following_id: author1, created_at: daysAgo(6) }],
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
    storage: new Map<string, StoredBlob>(),
    uploadTokens: new Map<string, string>(),
  };
}

function getDb(): MockDb {
  const g = globalThis as typeof globalThis & { [GLOBAL_STORE_KEY]?: MockDb };
  if (!g[GLOBAL_STORE_KEY]) {
    g[GLOBAL_STORE_KEY] = createSeedDb();
  }
  return g[GLOBAL_STORE_KEY];
}

export function resetMockDbForTests() {
  const g = globalThis as typeof globalThis & { [GLOBAL_STORE_KEY]?: MockDb };
  g[GLOBAL_STORE_KEY] = createSeedDb();
}

export type MockFilter =
  | { type: "eq"; col: string; val: unknown }
  | { type: "neq"; col: string; val: unknown }
  | { type: "gte"; col: string; val: unknown }
  | { type: "lte"; col: string; val: unknown }
  | { type: "is"; col: string; val: unknown }
  | { type: "in"; col: string; val: unknown[] }
  | { type: "or"; expr: string };

export type MockQueryPayload = {
  table: string;
  op: "select" | "insert" | "update" | "delete";
  selectStr?: string | undefined;
  selectOpts?: { count?: "exact"; head?: boolean } | undefined;
  filters?: MockFilter[] | undefined;
  order?: { col: string; ascending: boolean } | undefined;
  limit?: number | undefined;
  payload?: unknown;
  singleMode?: "single" | "maybeSingle" | undefined;
};

export type MockResult<T = unknown> = {
  data: T;
  error: { message: string; code?: string } | null;
  count?: number | null;
};

type GenericRow = Record<string, unknown>;

function getTableRows(db: MockDb, table: string): GenericRow[] | null {
  switch (table) {
    case "app_users":
      return db.app_users as unknown as GenericRow[];
    case "app_sessions":
      return db.app_sessions as unknown as GenericRow[];
    case "app_auth_rate_limits":
      return db.app_auth_rate_limits as unknown as GenericRow[];
    case "profiles":
      return db.profiles as unknown as GenericRow[];
    case "user_roles":
      return db.user_roles as unknown as GenericRow[];
    case "posts":
      return db.posts as unknown as GenericRow[];
    case "post_media":
      return db.post_media as unknown as GenericRow[];
    case "likes":
      return db.likes as unknown as GenericRow[];
    case "bookmarks":
      return db.bookmarks as unknown as GenericRow[];
    case "comments":
      return db.comments as unknown as GenericRow[];
    case "follows":
      return db.follows as unknown as GenericRow[];
    case "notifications":
      return db.notifications as unknown as GenericRow[];
    case "semesters":
      return db.semesters as unknown as GenericRow[];
    case "system_bootstrap_locks":
      return db.system_bootstrap_locks as unknown as GenericRow[];
    case "telegram_subscribers":
      return db.telegram_subscribers as unknown as GenericRow[];
    case "telegram_link_tokens":
      return db.telegram_link_tokens as unknown as GenericRow[];
    case "payment_declarations":
      return db.payment_declarations as unknown as GenericRow[];
    case "payment_verification_logs":
      return db.payment_verification_logs as unknown as GenericRow[];
    case "telegram_reminder_deliveries":
      return db.telegram_reminder_deliveries as unknown as GenericRow[];
    case "telegram_notification_outbox":
      return db.telegram_notification_outbox as unknown as GenericRow[];
    case "telegram_post_deliveries":
      return db.telegram_post_deliveries as unknown as GenericRow[];
    case "telegram_webhook_events":
      return db.telegram_webhook_events as unknown as GenericRow[];
    default:
      return null;
  }
}

function matchesOrExpr(row: GenericRow, expr: string): boolean {
  const parts = expr.split(",");
  return parts.some((part) => {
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
    if (op === "eq") {
      return val === pattern.toLowerCase();
    }
    return false;
  });
}

function compareValues(a: unknown, b: unknown): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a ?? "").localeCompare(String(b ?? ""));
}

function matchesFilters(row: GenericRow, filters: MockFilter[]): boolean {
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

function hydrateRow(
  db: MockDb,
  table: string,
  row: GenericRow,
  selectStr?: string,
): GenericRow | null {
  if (!selectStr || selectStr === "*") return { ...row };
  const result: GenericRow = { ...row };

  if (table === "posts") {
    const author = db.profiles.find((p) => p.id === row["author_id"]);
    if (selectStr.includes("author:profiles")) {
      result["author"] = author
        ? {
            id: author.id,
            full_name: author.full_name,
            avatar_url: author.avatar_url,
            university: author.university,
            department: author.department,
          }
        : null;
    }
    if (selectStr.includes("post_media")) {
      result["post_media"] = db.post_media
        .filter((m) => m.post_id === row["id"])
        .map((m) => ({ ...m }));
    }
    if (selectStr.includes("likes(count)")) {
      result["likes"] = [{ count: db.likes.filter((l) => l.post_id === row["id"]).length }];
    }
    if (selectStr.includes("comments(count)")) {
      result["comments"] = [{ count: db.comments.filter((c) => c.post_id === row["id"]).length }];
    }
  } else if (table === "bookmarks" && selectStr.includes("post:posts")) {
    const post = db.posts.find((p) => p.id === row["post_id"]);
    result["post"] = post
      ? hydrateRow(
          db,
          "posts",
          post as unknown as GenericRow,
          "author:profiles!posts_author_id_fkey,post_media(*),likes(count),comments(count)",
        )
      : null;
  } else if (table === "notifications") {
    if (selectStr.includes("actor:profiles")) {
      const actor = db.profiles.find((p) => p.id === row["actor_id"]);
      result["actor"] = actor
        ? { id: actor.id, full_name: actor.full_name, avatar_url: actor.avatar_url }
        : null;
    }
    if (selectStr.includes("post:posts")) {
      const post = db.posts.find((p) => p.id === row["post_id"]);
      result["post"] = post ? { id: post.id, title: post.title } : null;
    }
  } else if (table === "comments" && selectStr.includes("author:profiles")) {
    const author = db.profiles.find((p) => p.id === row["author_id"]);
    result["author"] = author
      ? { id: author.id, full_name: author.full_name, avatar_url: author.avatar_url }
      : null;
  } else if (table === "post_media" && selectStr.includes("post:posts")) {
    const post = db.posts.find((p) => p.id === row["post_id"]);
    if (!post && selectStr.includes("!inner")) return null;
    result["post"] = post ? { author_id: post.author_id, status: post.status } : null;
  }

  return result;
}

function checkUniqueConstraint(
  db: MockDb,
  table: string,
  candidate: GenericRow,
  ignoreRow?: GenericRow,
): string | null {
  if (table === "telegram_subscribers") {
    const dupUser = db.telegram_subscribers.find(
      (r) =>
        (r as unknown as GenericRow) !== ignoreRow &&
        r.telegram_user_id === candidate["telegram_user_id"],
    );
    if (dupUser)
      return "duplicate key value violates unique constraint telegram_subscribers_telegram_user_id_key";
    if (candidate["profile_id"]) {
      const dupProfile = db.telegram_subscribers.find(
        (r) =>
          (r as unknown as GenericRow) !== ignoreRow && r.profile_id === candidate["profile_id"],
      );
      if (dupProfile)
        return "duplicate key value violates unique constraint telegram_subscribers_profile_id_uidx";
    }
  } else if (table === "telegram_link_tokens") {
    const dup = db.telegram_link_tokens.find(
      (r) => (r as unknown as GenericRow) !== ignoreRow && r.token_hash === candidate["token_hash"],
    );
    if (dup) return "duplicate key value violates unique constraint telegram_link_tokens_pkey";
  } else if (table === "payment_declarations") {
    const dup = db.payment_declarations.find(
      (r) =>
        (r as unknown as GenericRow) !== ignoreRow &&
        r.semester_id === candidate["semester_id"] &&
        r.subscriber_id === candidate["subscriber_id"],
    );
    if (dup)
      return "duplicate key value violates unique constraint payment_declarations_semester_subscriber_uidx";
  } else if (table === "telegram_notification_outbox") {
    const dup = db.telegram_notification_outbox.find(
      (r) => (r as unknown as GenericRow) !== ignoreRow && r.event_key === candidate["event_key"],
    );
    if (dup)
      return "duplicate key value violates unique constraint telegram_notification_outbox_event_key_key";
  } else if (table === "telegram_post_deliveries") {
    const dup = db.telegram_post_deliveries.find(
      (r) =>
        (r as unknown as GenericRow) !== ignoreRow &&
        r.outbox_id === candidate["outbox_id"] &&
        r.subscriber_id === candidate["subscriber_id"],
    );
    if (dup)
      return "duplicate key value violates unique constraint telegram_post_deliveries_outbox_subscriber_uidx";
  } else if (table === "telegram_webhook_events") {
    const dup = db.telegram_webhook_events.find(
      (r) => (r as unknown as GenericRow) !== ignoreRow && r.update_id === candidate["update_id"],
    );
    if (dup) return "duplicate key value violates unique constraint telegram_webhook_events_pkey";
  } else if (table === "system_bootstrap_locks") {
    const dup = db.system_bootstrap_locks.find(
      (r) => (r as unknown as GenericRow) !== ignoreRow && r.lock_key === candidate["lock_key"],
    );
    if (dup) return "duplicate key value violates unique constraint system_bootstrap_locks_pkey";
  }
  return null;
}

function defaultRowForInsert(table: string, input: GenericRow): GenericRow {
  const now = new Date().toISOString();
  const id = (input["id"] as string | undefined) ?? randomUUID();
  if (table === "posts") {
    return {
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
      ...input,
    };
  }
  if (table === "post_media") {
    return {
      id,
      owner_id: null,
      path: null,
      caption: null,
      position: 0,
      created_at: now,
      ...input,
    };
  }
  if (table === "comments") {
    return {
      id,
      parent_id: null,
      created_at: now,
      ...input,
    };
  }
  if (table === "notifications") {
    return {
      id,
      actor_id: null,
      post_id: null,
      read: false,
      created_at: now,
      ...input,
    };
  }
  if (table === "semesters") {
    return {
      id,
      reminder_frequency_hours: 72,
      reminders_enabled: false,
      created_by: null,
      created_at: now,
      updated_at: now,
      ...input,
    };
  }
  if (table === "telegram_subscribers") {
    return {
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
      ...input,
    };
  }
  if (table === "telegram_link_tokens") {
    return {
      used_at: null,
      created_at: now,
      ...input,
    };
  }
  if (table === "payment_declarations") {
    return {
      id,
      profile_id: null,
      declared_at: null,
      verified_at: null,
      verified_by: null,
      verification_note: null,
      created_at: now,
      updated_at: now,
      ...input,
    };
  }
  if (table === "payment_verification_logs") {
    return {
      id,
      actor_profile_id: null,
      note: null,
      created_at: now,
      ...input,
    };
  }
  if (table === "telegram_reminder_deliveries") {
    return {
      id,
      telegram_message_id: null,
      error_message: null,
      sent_at: now,
      ...input,
    };
  }
  if (table === "telegram_notification_outbox") {
    return {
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
      ...input,
    };
  }
  if (table === "telegram_post_deliveries") {
    return {
      id,
      telegram_message_id: null,
      error_message: null,
      sent_at: now,
      ...input,
    };
  }
  if (table === "telegram_webhook_events") {
    return {
      telegram_user_id: null,
      received_at: now,
      ...input,
    };
  }
  if (table === "system_bootstrap_locks") {
    return {
      completed_by: null,
      completed_at: now,
      ...input,
    };
  }
  if (
    table === "app_sessions" ||
    table === "likes" ||
    table === "bookmarks" ||
    table === "follows"
  ) {
    return { created_at: now, ...input };
  }
  return { id, created_at: now, ...input };
}

function applyInsertSideEffects(db: MockDb, table: string, row: GenericRow) {
  const now = new Date().toISOString();
  if (table === "likes") {
    const post = db.posts.find((p) => p.id === row["post_id"]);
    const actorId = row["user_id"] as string;
    if (post?.author_id && post.author_id !== actorId) {
      db.notifications.push({
        id: randomUUID(),
        user_id: post.author_id,
        actor_id: actorId,
        type: "like",
        post_id: post.id,
        read: false,
        created_at: now,
      });
    }
  } else if (table === "comments") {
    const postId = row["post_id"] as string;
    const actorId = row["author_id"] as string;
    const parentId = row["parent_id"] as string | null;
    let targetId: string | null = null;
    let notifType = "comment";
    if (parentId) {
      const parent = db.comments.find((c) => c.id === parentId);
      targetId = parent?.author_id ?? null;
      notifType = "reply";
    } else {
      const post = db.posts.find((p) => p.id === postId);
      targetId = post?.author_id ?? null;
    }
    if (targetId && targetId !== actorId) {
      db.notifications.push({
        id: randomUUID(),
        user_id: targetId,
        actor_id: actorId,
        type: notifType,
        post_id: postId,
        read: false,
        created_at: now,
      });
    }
  } else if (table === "follows") {
    const targetId = row["following_id"] as string;
    const actorId = row["follower_id"] as string;
    if (targetId && targetId !== actorId) {
      db.notifications.push({
        id: randomUUID(),
        user_id: targetId,
        actor_id: actorId,
        type: "follow",
        post_id: null,
        read: false,
        created_at: now,
      });
    }
  }
}

export function executeMockQuery(query: MockQueryPayload): MockResult {
  const db = getDb();
  const rows = getTableRows(db, query.table);
  if (!rows) {
    return { data: null, error: { message: `Unknown table: ${query.table}` } };
  }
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
    const hydrated = matched
      .map((r) => hydrateRow(db, query.table, r, query.selectStr))
      .filter((r): r is GenericRow => r !== null);

    const totalCount = hydrated.length;
    if (query.selectOpts?.head) {
      return { data: null, count: totalCount, error: null };
    }
    const limited = typeof query.limit === "number" ? hydrated.slice(0, query.limit) : hydrated;
    if (query.singleMode === "maybeSingle") {
      return { data: limited[0] ?? null, count: totalCount, error: null };
    }
    if (query.singleMode === "single") {
      if (!limited[0]) {
        return { data: null, error: { message: "Row not found", code: "PGRST116" } };
      }
      return { data: limited[0], count: totalCount, error: null };
    }
    return { data: limited, count: totalCount, error: null };
  }

  if (query.op === "insert") {
    const items = Array.isArray(query.payload)
      ? (query.payload as GenericRow[])
      : [query.payload as GenericRow];
    const inserted: GenericRow[] = [];
    for (const item of items) {
      const row = defaultRowForInsert(query.table, item);
      const uniqueError = checkUniqueConstraint(db, query.table, row);
      if (uniqueError) {
        return { data: null, error: { message: uniqueError, code: "23505" } };
      }
      rows.push(row);
      applyInsertSideEffects(db, query.table, row);
      const hydrated = hydrateRow(db, query.table, row, query.selectStr);
      if (hydrated) inserted.push(hydrated);
    }
    if (query.singleMode === "single") {
      return { data: inserted[0] ?? null, error: null };
    }
    if (query.singleMode === "maybeSingle") {
      return { data: inserted[0] ?? null, error: null };
    }
    return { data: query.selectStr ? inserted : null, error: null };
  }

  if (query.op === "update") {
    const patch = (query.payload ?? {}) as GenericRow;
    const updated: GenericRow[] = [];
    for (const row of rows) {
      if (matchesFilters(row, filters)) {
        const candidate = { ...row, ...patch };
        const uniqueError = checkUniqueConstraint(db, query.table, candidate, row);
        if (uniqueError) {
          return { data: null, error: { message: uniqueError, code: "23505" } };
        }
        Object.assign(row, patch);
        const hydrated = hydrateRow(db, query.table, row, query.selectStr);
        if (hydrated) updated.push(hydrated);
      }
    }
    if (query.singleMode === "maybeSingle") {
      return { data: updated[0] ?? null, error: null };
    }
    if (query.singleMode === "single") {
      if (!updated[0]) {
        return { data: null, error: { message: "Row not found", code: "PGRST116" } };
      }
      return { data: updated[0], error: null };
    }
    return { data: query.selectStr ? updated : null, error: null };
  }

  // delete
  const removedIds: string[] = [];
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
    db.telegram_notification_outbox = db.telegram_notification_outbox.filter(
      (o) => !o.post_id || !idSet.has(o.post_id),
    );
    db.telegram_post_deliveries = db.telegram_post_deliveries.filter((d) => !idSet.has(d.post_id));
  }
  if (query.table === "semesters" && removedIds.length) {
    const idSet = new Set(removedIds);
    db.payment_declarations = db.payment_declarations.filter((p) => !idSet.has(p.semester_id));
    db.payment_verification_logs = db.payment_verification_logs.filter(
      (l) => !idSet.has(l.semester_id),
    );
    db.telegram_reminder_deliveries = db.telegram_reminder_deliveries.filter(
      (d) => !idSet.has(d.semester_id),
    );
  }
  if (query.table === "comments" && removedIds.length) {
    const idSet = new Set(removedIds);
    db.comments = db.comments.filter((c) => !c.parent_id || !idSet.has(c.parent_id));
  }
  return { data: null, error: null };
}

export function executeMockRpc(fn: string, args: Record<string, unknown> = {}): MockResult {
  const db = getDb();
  if (fn === "consume_app_auth_attempt") {
    const keyHash = String(args["_key_hash"] ?? "");
    const limit = Number(args["_limit"] ?? 10);
    const windowSeconds = Number(args["_window_seconds"] ?? 900);
    const nowMs = Date.now();
    const existing = db.app_auth_rate_limits.find((r) => r.key_hash === keyHash);
    if (!existing || Date.parse(existing.window_started_at) <= nowMs - windowSeconds * 1000) {
      if (existing) {
        existing.attempt_count = 1;
        existing.window_started_at = new Date(nowMs).toISOString();
      } else {
        db.app_auth_rate_limits.push({
          key_hash: keyHash,
          window_started_at: new Date(nowMs).toISOString(),
          attempt_count: 1,
        });
      }
      return { data: 1 <= limit, error: null };
    }
    existing.attempt_count += 1;
    return { data: existing.attempt_count <= limit, error: null };
  }

  if (fn === "create_app_account") {
    const phone = String(args["_phone"] ?? "");
    const fullName = String(args["_full_name"] ?? "");
    const passwordHash = String(args["_password_hash"] ?? "");
    const tokenHash = String(args["_token_hash"] ?? "");
    const expiresAt = String(args["_expires_at"] ?? "");

    const existing = db.app_users.find((u) => u.phone === phone);
    if (existing && existing.password_hash !== null) {
      return {
        data: null,
        error: { message: "Phone number already registered", code: "23505" },
      };
    }

    const now = new Date().toISOString();
    const userId = existing ? existing.id : randomUUID();
    if (existing) {
      existing.password_hash = passwordHash;
      existing.must_change_password = false;
    } else {
      db.app_users.push({
        id: userId,
        phone,
        password_hash: passwordHash,
        must_change_password: false,
        created_at: now,
      });
    }

    const profile = db.profiles.find((p) => p.id === userId);
    if (profile) {
      profile.full_name = fullName;
    } else {
      db.profiles.push({
        id: userId,
        full_name: fullName,
        avatar_url: null,
        bio: null,
        university: "Haramaya University",
        department: null,
        academic_year: null,
        interests: [],
        onboarded: false,
        created_at: now,
      });
    }

    if (!db.user_roles.some((r) => r.user_id === userId && r.role === "user")) {
      db.user_roles.push({ id: randomUUID(), user_id: userId, role: "user" });
    }

    db.app_sessions.push({
      token_hash: tokenHash,
      user_id: userId,
      expires_at: expiresAt,
      created_at: now,
    });

    return { data: userId, error: null };
  }

  if (fn === "increment_view") {
    const postId = String(args["_post_id"] ?? "");
    const post = db.posts.find((p) => p.id === postId && p.status === "published");
    if (post) post.view_count += 1;
    return { data: null, error: null };
  }

  return { data: null, error: { message: `Unknown RPC: ${fn}` } };
}

export function createMockSignedUploadUrl(bucket: string, path: string) {
  const db = getDb();
  const token = randomUUID();
  db.uploadTokens.set(`${bucket}/${path}`, token);
  return { data: { path, token }, error: null };
}

export function saveMockUploadedFile(
  bucket: string,
  path: string,
  token: string,
  bytes: Uint8Array,
  contentType: string,
) {
  const db = getDb();
  const key = `${bucket}/${path}`;
  const expected = db.uploadTokens.get(key);
  if (!expected || expected !== token) {
    return { error: { message: "Invalid or expired upload token." } };
  }
  db.uploadTokens.delete(key);
  db.storage.set(key, { bytes, contentType });
  return { error: null };
}

export function getMockStoredFile(bucket: string, path: string): StoredBlob | null {
  return getDb().storage.get(`${bucket}/${path}`) ?? null;
}

export function removeMockStoredFiles(bucket: string, paths: string[]) {
  const db = getDb();
  for (const p of paths) {
    db.storage.delete(`${bucket}/${p}`);
  }
  return { data: [], error: null };
}

function createBuilder(table: string) {
  const state: MockQueryPayload = {
    table,
    op: "select",
    filters: [],
  };

  const run = async (): Promise<MockResult> => executeMockQuery(state);

  const builder = {
    select(selectStr?: string, selectOpts?: { count?: "exact"; head?: boolean }) {
      if (state.op === "select") {
        state.selectStr = selectStr;
        state.selectOpts = selectOpts;
      } else {
        state.selectStr = selectStr ?? "*";
      }
      return builder;
    },
    insert(payload: unknown) {
      state.op = "insert";
      state.payload = payload;
      return builder;
    },
    update(payload: unknown) {
      state.op = "update";
      state.payload = payload;
      return builder;
    },
    delete() {
      state.op = "delete";
      return builder;
    },
    eq(col: string, val: unknown) {
      state.filters = [...(state.filters ?? []), { type: "eq", col, val }];
      return builder;
    },
    neq(col: string, val: unknown) {
      state.filters = [...(state.filters ?? []), { type: "neq", col, val }];
      return builder;
    },
    gte(col: string, val: unknown) {
      state.filters = [...(state.filters ?? []), { type: "gte", col, val }];
      return builder;
    },
    lte(col: string, val: unknown) {
      state.filters = [...(state.filters ?? []), { type: "lte", col, val }];
      return builder;
    },
    is(col: string, val: unknown) {
      state.filters = [...(state.filters ?? []), { type: "is", col, val }];
      return builder;
    },
    in(col: string, val: unknown[]) {
      state.filters = [...(state.filters ?? []), { type: "in", col, val }];
      return builder;
    },
    or(expr: string) {
      state.filters = [...(state.filters ?? []), { type: "or", expr }];
      return builder;
    },
    order(col: string, opts?: { ascending?: boolean }) {
      state.order = { col, ascending: opts?.ascending ?? true };
      return builder;
    },
    limit(n: number) {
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
    then<TResult1 = MockResult, TResult2 = never>(
      onfulfilled?: ((value: MockResult) => TResult1 | PromiseLike<TResult1>) | null,
      onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
    ) {
      return run().then(onfulfilled, onrejected);
    },
  };

  return builder;
}

export function createMockSupabaseAdminClient() {
  return {
    from(table: string) {
      return createBuilder(table);
    },
    rpc(fn: string, args?: Record<string, unknown>) {
      return Promise.resolve(executeMockRpc(fn, args));
    },
    storage: {
      from(bucket: string) {
        return {
          async createSignedUploadUrl(path: string, _opts?: { upsert?: boolean }) {
            return createMockSignedUploadUrl(bucket, path);
          },
          async createSignedUrl(path: string, _expiresIn: number) {
            const blob = getMockStoredFile(bucket, path);
            if (!blob) {
              return {
                data: { signedUrl: "" },
                error: { message: "Stored file not found." },
              };
            }
            const b64 = Buffer.from(blob.bytes).toString("base64");
            return {
              data: { signedUrl: `data:${blob.contentType};base64,${b64}` },
              error: null,
            };
          },
          async remove(paths: string[]) {
            return removeMockStoredFiles(bucket, paths);
          },
        };
      },
    },
  };
}
