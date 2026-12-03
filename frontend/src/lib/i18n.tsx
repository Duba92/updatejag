import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "om" | "en";

const STORAGE_KEY = "jag-lang";

const CATEGORY_LABELS: Record<string, { om: string; en: string }> = {
  "First-Year Experience": {
    om: "Muuxannoo Waggaa 1ffaa",
    en: "First-Year Experience",
  },
  "Academic Success": {
    om: "Milkaa'ina Barnootaa",
    en: "Academic Success",
  },
  "GPA Improvement": {
    om: "Fooyya'iinsa GPA",
    en: "GPA Improvement",
  },
  "Department Selection": {
    om: "Filannoo Muummee",
    en: "Department Selection",
  },
  "Campus Life": { om: "Jireenya Kaampasii", en: "Campus Life" },
  Accommodation: { om: "Bultii fi Doormii", en: "Accommodation" },
  "Financial Challenges": {
    om: "Rakkina Maallaqaa",
    en: "Financial Challenges",
  },
  "Personal Development": {
    om: "Guddina Dhuunfaa",
    en: "Personal Development",
  },
  "Technology and Learning": {
    om: "Teknooloojii fi Barnoota",
    en: "Technology and Learning",
  },
  "Career Experience": {
    om: "Muuxannoo Hojii",
    en: "Career Experience",
  },
  "Internship Experience": {
    om: "Muuxannoo Intarnshiippii",
    en: "Internship Experience",
  },
  "Scholarship Experience": {
    om: "Muuxannoo Iskoolarshiippii",
    en: "Scholarship Experience",
  },
  Leadership: { om: "Hoggansa", en: "Leadership" },
  "Study Tips": { om: "Gorsa Qo'annoo", en: "Study Tips" },
  "Other Experiences": {
    om: "Muuxannoowwan Biroo",
    en: "Other Experiences",
  },
};

const YEAR_LABELS: Record<string, { om: string; en: string }> = {
  "Pre-university": { om: "Yunivarsiitii duraa", en: "Pre-university" },
  "1st year": { om: "Waggaa 1ffaa", en: "1st year" },
  "2nd year": { om: "Waggaa 2ffaa", en: "2nd year" },
  "3rd year": { om: "Waggaa 3ffaa", en: "3rd year" },
  "4th year": { om: "Waggaa 4ffaa", en: "4th year" },
  "5th year": { om: "Waggaa 5ffaa", en: "5th year" },
  "6th year": { om: "Waggaa 6ffaa", en: "6th year" },
  "7th year": { om: "Waggaa 7ffaa", en: "7th year" },
  Graduated: { om: "Eebbifamaa / Eebbifamtuu", en: "Graduated" },
  Graduate: { om: "Eebbifamaa / Eebbifamtuu", en: "Graduated" },
  Alumni: { om: "Miseensa Durii (Alumni)", en: "Alumni" },
};

export function translateCategory(category: string, lang: Lang): string {
  return CATEGORY_LABELS[category]?.[lang] ?? category;
}

export function translateAcademicYear(year: string, lang: Lang): string {
  return YEAR_LABELS[year]?.[lang] ?? year;
}

const dict = {
  "brand.short": { om: "JAG", en: "JAG" },
  "brand.full": {
    om: "Waldaanna Barattootaa Dhaloota Jaatanii Alii",
    en: "Jatani Ali Generation Students Association",
  },
  "brand.heroTitle": {
    om: "Waldaanna Barattootaa JAG",
    en: "JAG Students Association",
  },

  "nav.home": { om: "Fuula Duraa", en: "Home" },
  "nav.explore": { om: "Qoradhu", en: "Explore" },
  "nav.experiences": { om: "Muuxannoo", en: "Experiences" },
  "nav.create": { om: "Uumi", en: "Create" },
  "nav.createPost": { om: "Maxxansa uumi", en: "Create post" },
  "nav.alerts": { om: "Beeksisa", en: "Alerts" },
  "nav.profile": { om: "Profaayila", en: "Profile" },
  "nav.login": { om: "Seeni", en: "Login" },
  "nav.loginSignup": { om: "Seeni / Galmaa'i", en: "Login / Sign up" },
  "nav.myProfile": { om: "Profaayila koo", en: "My profile" },
  "nav.editProfile": { om: "Profaayila gulaali", en: "Edit profile" },
  "nav.logout": { om: "Ba'i", en: "Log out" },
  "nav.search": { om: "Barbaadi", en: "Search" },
  "nav.notifications": { om: "Beeksisa", en: "Notifications" },
  "nav.account": { om: "Akkaawuntii kee", en: "Your account" },
  "nav.admin": { om: "Bulchiinsa", en: "Admin" },

  "hero.eyebrow": {
    om: "Yuunivarsiitii Haramayaa · Barattoonni wal gargaaru",
    en: "Haramaya University · Students helping students",
  },
  "hero.tagline": {
    om: "Muuxannoon kee nama tokkoof qajeelfama ta'a.",
    en: "Your Experience Can Guide Someone.",
  },
  "hero.desc": {
    om: "Muuxannoo dhugaa barattoota Yuunivarsiitii Haramayaa. Beekumsa kee qoodi, kan biroo irraa baradhu, dhaloota itti aanu gargaari.",
    en: "Real student experiences from Haramaya University. Share your knowledge, learn from others, and help the next generation succeed.",
  },
  "hero.explore": { om: "Muuxannoo Qoradhu", en: "Explore Experiences" },
  "hero.share": { om: "Muuxannoo Kee Qoodi", en: "Share Your Experience" },
  "hero.donate": { om: "Gumaachi / Donate", en: "Donate" },
  "hero.join": { om: "JAG Makami", en: "Join JAG" },
  "stats.posts": { om: "Muuxannoo qoodaman", en: "Shared experiences" },
  "stats.students": { om: "Barattoonni makaman", en: "Students joined" },

  "donate.title": {
    om: "Waldaanna JAG Deeggari (Gumaacha)",
    en: "Support JAG Association (Donate)",
  },
  "donate.subtitle": {
    om: "Karaalee kaffaltii bulchaan qopheesse fayyadamuun gumaacha kee raawwadhu.",
    en: "Use the official payment methods configured by the JAG administrator.",
  },
  "donate.semester": { om: "Seemisteera", en: "Semester" },
  "donate.amount": { om: "Hanga gumaachaa", en: "Contribution amount" },
  "donate.account": { om: "Lakkoofsa herregaa", en: "Payment account" },
  "donate.instructions": {
    om: "Qajeelfama kaffaltii",
    en: "Payment instructions",
  },
  "donate.copyAccount": { om: "Herrega koppii godhi", en: "Copy account" },
  "donate.copied": {
    om: "Herregni koppii ta'eera",
    en: "Payment account copied",
  },
  "donate.telegramHint": {
    om: "Kaffaltii erga xumurtee booda boota Telegram keenya irratti '💰 I Paid' cuqaasi.",
    en: "After paying, tap '💰 I Paid' in our Telegram bot to submit verification.",
  },
  "donate.openBot": { om: "Boota Telegram bani", en: "Open Telegram Bot" },
  "donate.notConfigured": {
    om: "Karaan kaffaltii bulchaadhaan ammaaf hin qophoofne.",
    en: "Payment methods have not been configured by the administrator yet.",
  },
  "donate.close": { om: "Cufi", en: "Close" },

  "section.featured": { om: "Muuxannoo filataman", en: "Featured experiences" },
  "section.latest": {
    om: "Kan dhiyeenya barattootaa",
    en: "Latest from students",
  },
  "section.seeAll": { om: "Hunda ilaali", en: "See all" },
  "section.trending": { om: "Kan amma beekkaman", en: "Trending now" },
  "section.categories": { om: "Ramaddii beekkaman", en: "Popular categories" },
  "section.listen": {
    om: "Muuxannoo dhaggeeffadhu",
    en: "Listen to experiences",
  },
  "section.watch": { om: "Daawwadhuut baradhu", en: "Watch & learn" },
  "empty.posts": {
    om: "Amma muuxannoon hin jiru — jalqaba ta'ee qoodi.",
    en: "No posts yet — be the first to share.",
  },

  "how.title": { om: "JAG akkataa hojjetu", en: "How JAG works" },
  "how.step1.t": { om: "Muuxannoo kee qoodi", en: "Share your experience" },
  "how.step1.d": {
    om: "Barreessi, suuraa fe'i ykn viidiyoo YouTube dabali.",
    en: "Write, upload photos or add a YouTube video.",
  },
  "how.step2.t": { om: "Kan biroo irraa baradhu", en: "Learn from others" },
  "how.step2.d": {
    om: "Seenaa dhugaa barattoota karaa sana dabran dubbisi.",
    en: "Read honest stories from students who've been there.",
  },
  "how.step3.t": { om: "Nama tokko qajeelchi", en: "Guide someone" },
  "how.step3.d": {
    om: "Yaada kenni, gaaffii deebisi, barataa itti aanu jajjabeeysi.",
    en: "Comment, answer and encourage the next student.",
  },
  "how.step4.t": { om: "Waliin guddadhaa", en: "Grow together" },
  "how.step4.d": {
    om: "Barattoota hordofi, hawaasa hunda ol kaasu ijaari.",
    en: "Follow students and build a community that lifts everyone.",
  },
  "how.step": { om: "TARKANFII", en: "STEP" },

  "footer.desc": {
    om: "Waldaanna Barattootaa Dhalootaa Jaatanii Alii (JAG) — barattoota Yuunivarsiitii Haramayaaf. Muuxannoon kee nama tokkoof qajeelfama ta'a.",
    en: "Jatani Ali Generation (JAG) Students Association — Waldeenna Barattootaa Dhaloota Jaatanii Alii. For students of Haramaya University. Your Experience Can Guide Someone.",
  },
  "footer.about": { om: "Waa'ee JAG", en: "About JAG" },
  "footer.guidelines": {
    om: "Qajeelfama hawaasaa",
    en: "Community guidelines",
  },
  "footer.privacy": { om: "Iccitii & seera", en: "Privacy & terms" },
  "footer.contact": { om: "Quunnamtii", en: "Contact" },
  "footer.copyright": {
    om: 'Waldaanna Barattootaa Dhalootaa Jaatanii Alii (JAG). "Ilmaan teessani barsiifadhaa!"',
    en: 'Jatani Ali Generation (JAG) Students Association. "Ilmaan teessani barsiifadhaa!"',
  },

  "auth.subtitle": {
    om: "Barattoota Yuunivarsiitii Haramayaaf. Lakkoofsa bilbilaa fi jecha iccitiitiin galmaa'aa/seenaa; koodiin OTP hin barbaachisu.",
    en: "For Haramaya University students. Sign up and sign in with your phone number and password—no OTP required.",
  },
  "auth.join": { om: "JAG Makami", en: "Join JAG" },
  "auth.signin": { om: "Seeni", en: "Sign in" },
  "auth.fullName": { om: "Maqaa guutuu", en: "Full name" },
  "auth.phone": { om: "Lakkoofsa bilbilaa", en: "Phone number" },
  "auth.password": { om: "Jecha iccitii", en: "Password" },
  "auth.createAccount": { om: "Akkaawuntii uumi", en: "Create account" },
  "auth.haveAccount": {
    om: "Miseensa taatee jirtaa? Seeni",
    en: "Already a member? Sign in",
  },
  "auth.noAccount": {
    om: "Akkaawuntii hin qabduu? Galmaa'i",
    en: "No account? Join",
  },
  "auth.signinTitle": { om: "JAG seeni", en: "Sign in to JAG" },
  "auth.pleaseWait": { om: "Tana obsi…", en: "Please wait…" },
  "auth.newToJag": {
    om: "JAG haaraa? Akkaawuntii uumi",
    en: "New to JAG? Create account",
  },
  "auth.showPassword": { om: "Jecha iccitii agarsiisi", en: "Show password" },
  "auth.hidePassword": { om: "Jecha iccitii dhoksi", en: "Hide password" },
  "auth.welcomeToast": { om: "Baga nagaan JAG dhufte!", en: "Welcome to JAG!" },

  "pw.forceTitle": {
    om: "Jecha Iccitii Kee Amma Jijjiiri",
    en: "Change Your Temporary Password Now",
  },
  "pw.forceDesc": {
    om: "Bulchaan jecha iccitii yerootii karaa Telegram siif ergeera. Itti fufuuf jecha iccitii haaraa dhuunfaa kee galchi.",
    en: "An administrator sent you a temporary password via Telegram. You must set a new personal password immediately before continuing.",
  },
  "pw.sectionTitle": { om: "Jecha Iccitii Jijjiiri", en: "Change Password" },
  "pw.sectionDesc": {
    om: "Nageenya akkaawuntii keetiif jecha iccitii kee yeroo barbaaddetti jijjiiri.",
    en: "Update your account password anytime to keep your profile secure.",
  },
  "pw.current": {
    om: "Jecha iccitii ammaa (ykn kan yeroo)",
    en: "Current (or temporary) password",
  },
  "pw.new": { om: "Jecha iccitii haaraa", en: "New password" },
  "pw.confirm": {
    om: "Jecha iccitii haaraa mirkaneessi",
    en: "Confirm new password",
  },
  "pw.submit": { om: "Jecha iccitii jijjiiri", en: "Update password" },
  "pw.saving": { om: "Jijjiiramaa jira…", en: "Updating…" },
  "pw.mismatch": {
    om: "Jechoonni iccitii haaraan wal hin simne.",
    en: "New passwords do not match.",
  },
  "pw.tooShort": {
    om: "Jechi iccitii haaraan yoo xiqqaate arfii 8 qabaachuu qaba.",
    en: "New password must be at least 8 characters.",
  },
  "pw.updated": {
    om: "Jechi iccitii kee milkaa'inaan jijjiirameera.",
    en: "Your password has been updated.",
  },

  "experiences.title": {
    om: "Muuxannoo barattootaa",
    en: "Student experiences",
  },
  "experiences.subtitle": {
    om: "Seenaa dhugaa barattoota bakka ati jirtu dabran irraa.",
    en: "Honest stories from students who've been where you are.",
  },
  "experiences.all": { om: "Hunda", en: "All" },
  "experiences.empty": {
    om: "Asitti ammaaf muuxannoon hin jiru",
    en: "No experiences here yet",
  },
  "experiences.shareFirst": {
    om: "Jalqaba ta'ii qoodi →",
    en: "Share the first one →",
  },

  "explore.title": { om: "Qoradhu", en: "Explore" },
  "explore.placeholder": {
    om: "Muuxannoo, mataduree ykn yuunivarsiitii barbaadi…",
    en: "Search experiences, topics, universities…",
  },
  "explore.tab.all": { om: "Hunda", en: "All" },
  "explore.tab.experiences": { om: "Muuxannoo", en: "Experiences" },
  "explore.tab.photos": { om: "Suuraa", en: "Photos" },
  "explore.tab.audio": { om: "Sagalee", en: "Audio" },
  "explore.tab.videos": { om: "Viidiyoo", en: "Videos" },
  "explore.sort.latest": { om: "Haaraa", en: "Latest" },
  "explore.sort.popular": { om: "Beekamaa", en: "Most popular" },
  "explore.sort.liked": { om: "Jaallatamaa", en: "Most liked" },
  "explore.sort.viewed": { om: "Daawwatamaa", en: "Most viewed" },
  "explore.allCategories": { om: "Ramaddii hunda", en: "All categories" },
  "explore.results": { om: "bu'aawwan", en: "results" },
  "explore.emptyTitle": { om: "Homtuu hin argamne", en: "Nothing found" },
  "explore.emptyDesc": {
    om: "Jecha ykn ramaddii biraa yaali.",
    en: "Try a different word or category.",
  },

  "create.newTitle": {
    om: "Muuxannoo kee qoodi",
    en: "Share your experience",
  },
  "create.editTitle": { om: "Maxxansa gulaali", en: "Edit post" },
  "create.subtitle": {
    om: "Barreeffama, suuraa fi viidiyoo YouTube walitti fiduun seenaa kee qoodi.",
    en: "Combine writing, photos and a YouTube video — whatever helps tell your story.",
  },
  "create.titleLabel": { om: "Mataduree", en: "Title" },
  "create.titlePlaceholder": {
    om: "fkn. Qormaata waggaa jalqabaa akkamitti darbe",
    en: "e.g. How I survived my first exams",
  },
  "create.categoryLabel": { om: "Ramaddii", en: "Category" },
  "create.storyLabel": { om: "Seenaa kee", en: "Your story" },
  "create.photosLegend": { om: "Suuraawwan", en: "Photos" },
  "create.addPhotos": { om: "Suuraa dabali", en: "Add photos" },
  "create.removePhoto": { om: "Suuraa haqi", en: "Remove photo" },
  "create.captionPlaceholder": { om: "Ibsa suuraa", en: "Caption" },
  "create.photosHint": {
    om: "JPEG, PNG ykn WebP · tokko tokko haga MB 10 · baay'inaan 8",
    en: "JPEG, PNG or WebP · up to 10 MB each · max 8",
  },
  "create.youtubeLegend": { om: "Viidiyoo YouTube", en: "YouTube video" },
  "create.youtubeInvalid": {
    om: "Liinkiin kun kan YouTube sirrii hin fakkaatu.",
    en: "That doesn't look like a YouTube video link.",
  },
  "create.notifyUpdate": {
    om: "Miseensota Telegram irratti fooyya'iinsa kana beeksisi",
    en: "Notify Telegram subscribers about this post update",
  },
  "create.saveDraft": { om: "Wixinee olkaa'i", en: "Save draft" },
  "create.publish": { om: "Maxxansi", en: "Publish" },
  "create.savedDraft": { om: "Wixineen olkaa'ameera", en: "Draft saved" },
  "create.published": {
    om: "Maxxanfameera! Nama tokko gargaaruuf galatoomi.",
    en: "Published! Thanks for guiding someone.",
  },

  "post.draft": { om: "Wixinee", en: "Draft" },
  "post.unavailableTitle": {
    om: "Maxxansi kun hin argamu",
    en: "This post isn't available",
  },
  "post.unavailableDesc": {
    om: "Haqamuu ykn ammaaf wixinee ta'uu danda'a.",
    en: "It may have been removed or is still a draft.",
  },
  "post.exploreOthers": {
    om: "Maxxansa biraa qoradhu",
    en: "Explore other posts",
  },
  "post.save": { om: "Olkaa'i", en: "Save" },
  "post.saved": { om: "Olkaa'ameera", en: "Saved" },
  "post.removedSaved": {
    om: "Olkaa'aman keessaa haqameera",
    en: "Removed from saved",
  },
  "post.share": { om: "Qoodi", en: "Share" },
  "post.edit": { om: "Gulaali", en: "Edit" },
  "post.delete": { om: "Haqi", en: "Delete" },
  "post.linkCopied": { om: "Liinkiin koppii ta'eera", en: "Link copied" },
  "post.deleteConfirm": {
    om: "Maxxansa kana haquu barbaaddaa? Deebisuun hin danda'amu.",
    en: "Delete this post? This can't be undone.",
  },
  "post.deleted": { om: "Maxxansi haqameera", en: "Post deleted" },

  "comments.title": { om: "Yaadota", en: "Comments" },
  "comments.signInPrefix": { om: "Seeni", en: "Sign in" },
  "comments.signInSuffix": {
    om: "marii irratti hirmaachuuf.",
    en: "to join the conversation.",
  },
  "comments.reply": { om: "Deebisi", en: "Reply" },
  "comments.delete": { om: "Haqi", en: "Delete" },
  "comments.placeholder": {
    om: "Yaada ykn jajjabina qoodi…",
    en: "Share a thought or encouragement…",
  },
  "comments.replyPlaceholder": {
    om: "Deebii barreessi…",
    en: "Write a reply…",
  },
  "comments.submit": { om: "Yaada kenni", en: "Comment" },

  "settings.editTitle": { om: "Profaayila gulaali", en: "Edit profile" },
  "settings.welcomeTitle": {
    om: "Baga gara JAG dhufte!",
    en: "Welcome to JAG!",
  },
  "settings.welcomeDesc": {
    om: "Waa'ee kee barattoota biroof gabaabinaan qoodi.",
    en: "Tell other students a little about you.",
  },
  "settings.changePhoto": {
    om: "Suuraa profaayilaa jijjiiri",
    en: "Change profile photo",
  },
  "settings.fullName": { om: "Maqaa guutuu *", en: "Full name *" },
  "settings.university": {
    om: "Yuunivarsiitii ykn koolleejjii",
    en: "University or college",
  },
  "settings.department": { om: "Muummee (Department)", en: "Department" },
  "settings.academicYear": {
    om: "Waggaa barnootaa",
    en: "Academic year",
  },
  "settings.selectYear": { om: "Filadhu…", en: "Select…" },
  "settings.bio": { om: "Seenaa dhuunfaa (Bio)", en: "Bio" },
  "settings.interests": {
    om: "Dandeettii fi fedhii",
    en: "Skills & interests",
  },
  "settings.saveProfile": { om: "Profaayila olkaa'i", en: "Save profile" },
  "settings.saving": { om: "Olkaa'amaa jira…", en: "Saving…" },
  "settings.saved": { om: "Profaayilli olkaa'ameera", en: "Profile saved" },
  "settings.tgTitle": {
    om: "Beeksisa Telegram & Gumaacha Waldaannaa",
    en: "Telegram Updates & Association Contribution",
  },
  "settings.tgDesc": {
    om: "Beeksisa maxxansa haaraa argachuu fi haala kaffaltii seemisteeraa hordofuuf boota JAG walqunnamsiisi.",
    en: "Connect the JAG Telegram bot to get instant post alerts and manage your semester contribution status.",
  },
  "settings.tgContribution": { om: "Gumaacha", en: "Contribution" },
  "settings.tgAdminNote": { om: "Yaada bulchaa", en: "Admin note" },
  "settings.tgLinked": { om: "Walqunnameera", en: "Linked" },
  "settings.tgActive": {
    om: "Beeksisi hojii irra jira",
    en: "Notifications active",
  },
  "settings.tgPaused": {
    om: "Beeksisi dhaabbateera (itti fufuuf Telegram keessatti /start ergi)",
    en: "Notifications paused (send /start in Telegram to resume)",
  },
  "settings.tgBlocked": {
    om: "Bootni Telegram keessatti cufameera. Banii /start ergi.",
    en: "Bot was blocked in Telegram. Unblock and send /start to resume.",
  },
  "settings.tgUnlink": { om: "Addaan kuti", en: "Unlink" },
  "settings.tgUnlinked": {
    om: "Akkaawuntiin Telegram addaan citeera",
    en: "Telegram account unlinked",
  },
  "settings.tgGenerate": {
    om: "Koodii walquunnamtii Telegram uumi",
    en: "Generate Telegram Link Code",
  },
  "settings.tgGenerating": { om: "Uumamaa jira…", en: "Generating…" },
  "settings.tgGeneratedToast": {
    om: "Koodiin walquunnamtii uumameera (daqiiqaa 15f hojjeta)",
    en: "Linking code generated (valid for 15 minutes)",
  },
  "settings.tgStepTitle": {
    om: "Tarkaanfii tokkoon walqunnamsiisi:",
    en: "Connect in 1 step:",
  },
  "settings.tgStepDesc": {
    om: "Ajaja kana gara boota Telegram JAG ergi (daqiiqaa 15f hojjeta):",
    en: "Send this command to the JAG Telegram bot (valid for 15 minutes):",
  },
  "settings.tgOpenDirect": {
    om: "Kallattiin Telegram keessatti bani",
    en: "Open directly in Telegram",
  },

  "profile.notFound": {
    om: "Barataan kun hin jiru.",
    en: "This student doesn't exist.",
  },
  "profile.posts": { om: "maxxansa", en: "posts" },
  "profile.followers": { om: "hordoftoota", en: "followers" },
  "profile.following": { om: "kan hordofamu", en: "following" },
  "profile.follow": { om: "Hordofi", en: "Follow" },
  "profile.followingBtn": { om: "Hordofaa jirta", en: "Following" },
  "profile.edit": { om: "Profaayila gulaali", en: "Edit profile" },
  "profile.tab.posts": { om: "Maxxansa", en: "Posts" },
  "profile.tab.photos": { om: "Suuraa", en: "Photos" },
  "profile.tab.audio": { om: "Sagalee", en: "Audio" },
  "profile.tab.saved": { om: "Olkaa'aman", en: "Saved" },
  "profile.tab.drafts": { om: "Wixinee", en: "Drafts" },
  "profile.empty": { om: "Asitti homtuu hin jiru.", en: "Nothing here yet." },

  "notifications.title": { om: "Beeksisa", en: "Notifications" },
  "notifications.emptyTitle": {
    om: "Beeksisa haaraa hin qabdu",
    en: "You're all caught up",
  },
  "notifications.emptyDesc": {
    om: "Jaallachuun, yaadni fi hordoftoonni haaraan asitti mul'atu.",
    en: "Likes, comments and new followers show up here.",
  },
  "notifications.like": { om: "maxxansa kee jaallate", en: "liked your post" },
  "notifications.comment": {
    om: "maxxansa kee irratti yaada kenne",
    en: "commented on your post",
  },
  "notifications.reply": {
    om: "yaada keetiif deebii kenne",
    en: "replied to your comment",
  },
  "notifications.follow": {
    om: "si hordofuu jalqabe",
    en: "started following you",
  },

  "about.title": { om: "Waa'ee JAG", en: "About JAG" },
  "about.eyebrow": {
    om: "Waldaanna Barattootaa Dhaloota Jaatanii Alii",
    en: "Jatani Ali Generation Students Association",
  },
  "about.intro": {
    om: "JAG — Waldaanna Barattootaa Dhaloota Jaatanii Alii — hawaasa barattoota Yuunivarsiitii Haramayaa kan muuxannoo isaanii qooduun dhaloota itti aanuuf karaa laaffisanidha. Muuxannoon barataa tokkoo nama biraaf qajeelfama ta'a.",
    en: "JAG — the Jatani Ali Generation Students Association (Waldeenna Barattootaa Dhaloota Jaatanii Alii) — is a community for students of Haramaya University who share what they've lived through so the next student has an easier path. One student's experience can become another student's guide.",
  },
  "about.quote": {
    om: "“Ilmaan teessani barsiifadhaa!”",
    en: "“Ilmaan teessani barsiifadhaa!” — Educate your children!",
  },
  "about.quoteAttribution": {
    om: "Shaalaqaa Jaatanii Alii Tandhuu (1939–1992)",
    en: "Major Jatani Ali Tandhu (1939–1992)",
  },
  "about.historyTitle": {
    om: "Seenaa Guutuu Shaalaqaa Jaatanii Alii Tandhuu",
    en: "The History & Legacy of Jatani Ali Tandhu",
  },
  "about.historyLead": {
    om: "Shaalaqaa (Kumaalaa) Jaatanii Alii Tandhuu hogganaa cimaa, tajaajilaa hawaasaa fi abbaa mul'ataa kan jireenya hawaasa horsiisee bulaa Booranaa fi kibba Oromiyaa fooyyessuuf of kenneedha.",
    en: "Major (Shaalaqaa) Jatani Ali Tandhu was a visionary statesman, public servant, and leader from Borana who dedicated his life to uplifting pastoralist communities across southern Oromia through education, unity, and development.",
  },
  "about.earlyTitle": {
    om: "Dhalootaa fi Barnoota Jalqabaa (1939–1960moota)",
    en: "Early Life & Pioneer Education (1939–1960s)",
  },
  "about.earlyPeriod": { om: "1939 – 1952+", en: "1939 – 1952+" },
  "about.earlyBody": {
    om: "Jaatanii Alii Tandhuu naannoo bara 1939–1942tti ganda Malbanaa, godina Booranaa keessatti dhalate. Dhaloota Booranaa warra jalqabaa carraa barnoota ammayyaa argatan keessaa tokko ture. Bara 1952 irraa eegalee Finfinneetti Mana Barumsaa Bultii Madhaanii Alam (Medhane Alem Boarding School) seenee barnoota isaa cimsee hordofe. Dandeettii sammuu cimaa, ogummaa dubbii Afaan Oromoo, Amaariffaa fi Ingiliffaatiin, akkasumas hubannoo sirna Gadaa fi jireenya hawaasa horsiisee bulaa qabuun beekamaa ture.",
    en: "Born around 1939–1942 in Melbana in the Borana region of southern Ethiopia, Jatani Ali Tandhu belonged to the pioneering generation of Borana youth to access modern formal schooling. Beginning in 1952, he attended the Medhane Alem Boarding School in Addis Ababa alongside fellow education pioneers such as Tadhi Liban. Known for his sharp intellect and fluency in Afaan Oromo, Amharic, and English, he combined modern education with deep respect for Borana Gadaa heritage.",
  },
  "about.serviceTitle": {
    om: "Tajaajila Hawaasaa, Misoomaa fi Araara",
    en: "Public Service, Development & Regional Unity",
  },
  "about.servicePeriod": { om: "1960moota – 1991", en: "1960s – 1991" },
  "about.serviceBody": {
    om: "Jaataniin Humna Poolisii Itoophiyaa keessatti sadarkaa Shaalaqaatti (Major) tajaajiluun itti aansuunis Ministeera Dhimma Keessaa jalatti bulchaa naannoolee garaagaraa—kan akka bulchiinsa Booranaa (Yaa'a Balloo, Areeroo fi Mooyyalee), Gaamoo Goofaa, Iluu Abbaa Booraa fi bulchiinsa poolisii Finfinnee—keessatti amanamummaan hojjete. Yeroo bulchaa Naannoo Bulchiinsa Booranaa turetti, hawaasa Booranaa, Gujii, Gabraa fi ollaa isaanii gidduutti nagaa fi tokkummaa cimse. Rakkoo bishaanii fi doofummaa furuuf manneen barumsaa sadarkaa jalqabaa fi bultii barattootaa, haroowwan bishaanii hedduu, dirreewwan ispoortii, baankii fi bu'uuraalee misoomaa hedduu ijaarsise.",
    en: "Rising through the Ethiopian Police Force to the rank of Major (Shaalaqaa), Jatani Ali served in senior administrative roles under the Ministry of Interior, including leadership across Borana (Yabelo, Arero, and Moyale), Gamo Gofa, Ilubabor, and Addis Ababa police administration. As Governor of the Borana Administrative Region, he worked tirelessly to build peace and solidarity among Borana, Guji, Gabra, and neighboring communities. To overcome drought and marginalization, he spearheaded community primary schools, student hostels, earth water ponds (haroowwan) across arid lowlands, banks, ranches, and civic infrastructure.",
  },
  "about.exileTitle": {
    om: "Godaansa fi Wareegama (Adoolessa 2, 1992)",
    en: "Exile & Assassination (July 2, 1992)",
  },
  "about.exilePeriod": { om: "1991 – 1992", en: "1991 – 1992" },
  "about.exileBody": {
    om: "Jijjiirama siyaasaa bara 1991 booda, mirgaa fi kabaja ummata isaa irratti ejjennoo cimaa qabaachuu isaa irraa kan ka'e gara Keeniyaatti baqachuuf dirqame. Adoolessa 2, 1992tti magaalaa Naayiroobii keessatti shiraan ajjeefame. Wareegamni isaa ummata Oromoo fi Booranaa biratti gadda guddaa uume; seenaan isaa kitaaba hiriyyaa isaa Aabba Taadhii Liiban barreesse 'Jatani Ali Tandhu: Life & Legacy of a Borana Statesman' jedhuun galmaa'ee, soodduun yaadannoo isaa magaalaa Yaa'a Ballootti (Soodduu Jaatanii Alii) dhaabbateera.",
    en: "Following the political transition of 1991, his outspoken advocacy for his people's rights and refusal to compromise on community welfare forced him into exile in Kenya. On July 2, 1992, he was assassinated in Nairobi, Kenya. Remembered across Borana and Oromia as a principled statesman and martyr (gooticha), his biography was preserved by lifelong friend Tadhi Liban in 'Jatani Ali Tandhu: Life & Legacy of a Borana Statesman,' and he is honored at the Soodduu Jaatanii Alii monument in Yabelo and through the Jatani Ali Foundation.",
  },
  "about.adviceTitle": {
    om: "Gorsa Jaatanii Alii: Barnoota fi Guddina Hawaasaa",
    en: "His Famous Advice on Learning & Progress",
  },
  "about.adviceIntro": {
    om: "Jaatanii Alii bakka hawaasni walitti qabamuu fi ollaa horsiisee bulaa hunda keessatti dubbii tokko irra deddeebi'ee gorsa ture: beekumsii fi barnoonni qabeenya yoomiyyuu hin badne ta'uu isaa. Horsiisni loonii ongee fi rooba dhabuudhaan baduu danda'a; barnoonni garuu dhaloota barsiisee, rakkoo naannoo isaa qoratee furmaata kan fiduu fi hawaasa doofummaa keessaa kan baasudha jedhee barsiisaa ture. Gorsi isaa inni beekkamaan 'Waan Gurguddoo Sadii' jedhamee beekama:",
    en: "Wherever Jatani Ali met pastoralist families and elders, he taught that while cattle and material wealth can perish in a single drought, education stays with a person for life. He actively mobilized rural communities to build starter schools near settlements so children—boys and girls alike—could stay in school, gain literacy, enter universities, and return to uplift their society. His enduring message is remembered as the Three Great Pillars of Advice (Waan Gurguddoo Sadii):",
  },
  "about.pillar1Title": {
    om: "1. “Ilmaan teessani barsiifadhaa”",
    en: "1. “Educate Your Children”",
  },
  "about.pillar1Desc": {
    om: "Ijoollee dhiiraas ta'e dubaraa gara mana barumsaa ergaa; barnoonni furtuu bilisummaa, ogummaa fi gara fuulduraa jijjiiruuti. Barataan tokko yoo barate maatii fi hawaasa guutuu qajeelcha.",
    en: "Prioritize schooling and higher learning for every child. Education builds lasting self-reliance, opens doors to science and leadership, and empowers one educated student to guide an entire community.",
  },
  "about.pillar2Title": {
    om: "2. “Diratti mana jaarradhaa”",
    en: "2. “Build Permanent Homes in Towns”",
  },
  "about.pillar2Desc": {
    om: "Manneen barumsaa, buufata fayyaa fi tajaajila hawaasaa biratti qubsuma dhaabbataa ijaarrachuun maatii fi ijoolleen barnoota isaanii addaan osoo hin kutin akka itti fufan gargaara.",
    en: "Establish lasting settlements near schools, clinics, and civic centers so families gain stability and students do not have to abandon their education during seasonal hardships.",
  },
  "about.pillar3Title": {
    om: "3. “Beesee baankii naqadhaa”",
    en: "3. “Save Your Wealth in Banks”",
  },
  "about.pillar3Desc": {
    om: "Qabeenya horsiisaan argamu qofa irratti osoo hin daangeffamin, maallaqa baankii keessatti qusachuun yeroo ongee fi rakkinaatti maatii fi barnoota ijoollee eeguuf wabii cimaa ta'a.",
    en: "Convert vulnerable livestock wealth into secure savings. Banking protects families from recurring droughts and ensures parents can continuously fund their children's schooling.",
  },
  "about.jagConnectionTitle": {
    om: "Mul'anni Isaa JAG Keessatti Akkamitti Itti Fufa?",
    en: "How JAG Carries His Vision Forward Today",
  },
  "about.jagConnectionBody": {
    om: "Waldaannan Barattootaa Dhaloota Jaatanii Alii (JAG) Yuunivarsiitii Haramayaatti maqaa isaa kabajamaan kan moggaafame gorsa isaa 'Ilmaan teessani barsiifadhaa!' jedhu hojiitti hiikuufidha. Barattoonni muuxannoo waggaa jalqabaa, mala qo'annoo, qormaatota jireenya kaampasii fi gorsa hojii walii qooduudhaan barataan haaraan tokko qofaa isaa akka hin rakkanne wal deeggaru.",
    en: "Named in honor of his legacy, the Jatani Ali Generation (JAG) Students Association at Haramaya University puts 'Ilmaan teessani barsiifadhaa!' into action every day. By sharing honest advice on first-year transitions, study habits, GPA recovery, campus life, and careers, older students become guides for those arriving after them—building the educated, united generation Jatani Ali dreamed of.",
  },
  "about.guidelines": { om: "Qajeelfama hawaasaa", en: "Community guidelines" },
  "about.g1": {
    om: "Dhugaa dubbadhu. Waan dhugumaan ta'e—gaarii fi rakkina isaa—qoodi.",
    en: "Be honest. Share what really happened, good and bad.",
  },
  "about.g2": {
    om: "Kabaja qabaadhu. Yaada irratti mormi malee nama hin miidhin.",
    en: "Be kind. Disagree with ideas, never attack people.",
  },
  "about.g3": {
    om: "Suuraa mirga qabdu qofa olkaa'i.",
    en: "Only upload photos you have the right to share.",
  },
  "about.g4": {
    om: "Dubbii jibbaa, rakkisuu, spam ykn wanta qormaata sobaan darbuuf gargaaru hin maxxansin.",
    en: "No hate speech, harassment, spam or exam cheating material.",
  },
  "about.privacy": { om: "Iccitii & seera", en: "Privacy & terms" },
  "about.privacyText": {
    om: "Lakkoofsi bilbila keetii seenuuf qofa tajaajila malee barattoota biroof hin mul'atu. Maqaan, yuunivarsiitiin, muummeen fi seenaan kee profaayila irratti mul'ata. Maxxansa kee yeroo barbaaddetti gulaaluu ykn haquu dandeessa. Barreeffamni qajeelfama cabsu ni haqama.",
    en: "Your phone number is used only to sign you in and is never shown to other students. Your name, university, department and bio are public on your profile. You can edit or delete your own posts at any time. Content that breaks the guidelines may be removed.",
  },

  "gallery.close": { om: "Cufi", en: "Close" },
  "gallery.prev": { om: "Kan duraa", en: "Previous" },
  "gallery.next": { om: "Kan itti aanu", en: "Next" },

  "rich.heading": { om: "Mataduree", en: "Heading" },
  "rich.bold": { om: "Furdisi", en: "Bold" },
  "rich.italic": { om: "Jal'isi", en: "Italic" },
  "rich.bullet": { om: "Tarree tuqaa", en: "Bullet list" },
  "rich.numbered": { om: "Tarree lakkoofsaa", en: "Numbered list" },
  "rich.quote": { om: "Waraabbii", en: "Quote" },
  "rich.link": { om: "Liinkii", en: "Link" },

  "admin.eyebrow": { om: "Bulchiinsa JAG", en: "JAG Administration" },
  "admin.title": {
    om: "To'annoo Waldaannaa & Telegram",
    en: "Association & Telegram Control",
  },
  "admin.tabAssociation": {
    om: "Bulchiinsa Waldaannaa",
    en: "Association Management",
  },
  "admin.tabTelegram": {
    om: "Beeksisa Telegram",
    en: "Telegram Notifications",
  },
  "admin.kpiPending": {
    om: "Mirkaneessa Eegaa Jiran",
    en: "Pending Verifications",
  },
  "admin.kpiPaid": {
    om: "Kaffaltii Mirkanaa'an",
    en: "Confirmed Payments",
  },
  "admin.kpiUnpaid": {
    om: "Kan Hin Kaffalin (Seem. Ammaa)",
    en: "Unpaid (Active Sem.)",
  },
  "admin.kpiSubscribers": {
    om: "Fayyadamtoota Bootaa Hojii Irraa",
    en: "Active Bot Subscribers",
  },
  "admin.paymentSharedNote": {
    om: "Odeeffannoon kaffaltii kun qophii Gumaacha/Donate fuula duraa fi yaadachiisa Telegram irratti mul'ata.",
    en: "These payment details are displayed in both the homepage Donate dialog and Telegram contribution reminders.",
  },
  "admin.pwResetTitle": {
    om: "Jecha Iccitii Miseensaa Karaa Boota Telegram Haaromsi",
    en: "Member Password Reset (via Telegram Bot)",
  },
  "admin.pwResetDesc": {
    om: "Miseensaaf jecha iccitii yeroo qopheessitee kallattiin Telegram isaa irratti ergi. Miseensi kun yeroo seenu battalumatti jecha iccitii jijjiiruu qaba.",
    en: "Generate or enter a temporary password for a member and send it privately to their Telegram chat. They will be forced to change it immediately upon login.",
  },
  "admin.pwResetSearch": {
    om: "Maqaa, muummee ykn @username barbaadi…",
    en: "Search member name, department or @username…",
  },
  "admin.pwResetTempLabel": {
    om: "Jecha iccitii yeroo (duwwaa yoo dhiiste ofumaan uumama)",
    en: "Temporary password (leave blank to auto-generate)",
  },
  "admin.pwResetSendBtn": {
    om: "Jecha iccitii yeroo Telegram irratti ergi",
    en: "Send Temp Password via Bot",
  },
  "admin.pwResetSending": { om: "Ergamaa jira…", en: "Sending…" },
  "admin.pwResetSent": {
    om: "Jechi iccitii yeroo karaa Telegram ergameera. Miseensi yeroo seenu jijjiiruu qaba.",
    en: "Temporary password sent to the member via Telegram. They must change it on next sign-in.",
  },
  "admin.pwResetPendingBadge": {
    om: "Jijjiirraa Eegaa Jira",
    en: "Password Reset Pending",
  },
  "admin.pwResetLinked": { om: "Telegram Qunnameera", en: "Bot Linked" },
  "admin.pwResetNotLinked": {
    om: "Telegram Hin Qunnamne",
    en: "Not Linked",
  },

  "error.notFound": { om: "Fuulli hin argamne", en: "Page not found" },
  "error.notFoundDesc": {
    om: "Fuulli ati barbaaddaa jirtu hin jiru ykn bakka biraatti geeffameera.",
    en: "The page you're looking for doesn't exist or has been moved.",
  },
  "error.goHome": { om: "Gara fuula duraatti deebi'i", en: "Go home" },
  "error.failedLoad": {
    om: "Fuulli kun hin fe'amne",
    en: "This page didn't load",
  },
  "error.tryAgain": { om: "Ammalle yaali", en: "Try again" },
} as const;

export type TKey = keyof typeof dict;

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: TKey) => string;
};
const Ctx = createContext<LangCtx>({
  lang: "om",
  setLang: () => {},
  t: (k) => dict[k].om,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("om");
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "om" || saved === "en") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
    document.documentElement.lang = l;
  };
  const t = (k: TKey) => dict[k][lang];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
