import {
  createContext,
  useCallback,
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
  "nav.back": { om: "Duubatti", en: "Back" },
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
  "hero.donate": { om: "Gumaachi ", en: "Donate" },
  "hero.join": { om: "JAG Makami", en: "Join JAG" },
  "stats.posts": { om: "Muuxannoo qoodaman", en: "Shared experiences" },
  "stats.students": { om: "Barattoonni makaman", en: "Students joined" },

  "donate.title": {
    om: "Waldaanna JAG Deeggari ",
    en: "Support JAG Association ",
  },
  "donate.subtitle": {
    om: "Karaalee kaffaltii armaan gadii keessaa kamuu fayyadamuun hanga barbaadde gumaachuu dandeessa.",
    en: "Donate any amount you wish using any of the official accounts below.",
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
    om: "Barattoota waliin walqunnami, hawaasa hunda ol kaasu ijaari.",
    en: "Connect with students and build a community that lifts everyone.",
  },
  "how.step": { om: "TARKANFII", en: "STEP" },

  "footer.desc": {
    om: "Waldaanna Barattootaa Dhaloota Jaatanii Alii (JAG)",
    en: "Jatani Ali Generation (JAG) Students Association",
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
  "auth.passwordSignup": {
    om: "Jecha iccitii (lakkoofsa 4)",
    en: "Password (4 digits)",
  },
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
    om: "Jechi iccitii haaraan yoo xiqqaate arfii/lakkoofsa 4 qabaachuu qaba.",
    en: "New password must be at least 4 characters.",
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
  "settings.tgLinked": {
    om: "Telegram Walqunnameera",
    en: "Telegram Connected",
  },
  "settings.tgConnectedToast": {
    om: "Telegram milkaa'inaan walqunnameera!",
    en: "Telegram Connected!",
  },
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
  "settings.tgUnlink": { om: "Addaan kuti", en: "Disconnect" },
  "settings.tgUnlinked": {
    om: "Akkaawuntiin Telegram addaan citeera",
    en: "Telegram disconnected",
  },
  "settings.tgGenerate": {
    om: "Telegram Walqunnamsiisi",
    en: "Connect Telegram",
  },
  "settings.tgGenerating": { om: "Banamaa jira…", en: "Connecting…" },
  "settings.tgGeneratedToast": {
    om: "Walqunnamtii xumuruuf Telegram keessatti START cuqaasi",
    en: "Press START in Telegram to finish connecting",
  },
  "settings.tgStepTitle": {
    om: "Telegram keessatti START cuqaasi",
    en: "Press START in Telegram to finish connecting",
  },
  "settings.tgStepDesc": {
    om: "Akkuma Telegram keessatti START cuqaasteen fuulli kun ofumaan Telegram Walqunnameera jedhee agarsiisa.",
    en: "This page will automatically update to Telegram Connected once you press START.",
  },
  "settings.tgOpenDirect": {
    om: "Telegram Bani",
    en: "Open Telegram",
  },
  "settings.tgCancel": {
    om: "Haqi",
    en: "Cancel",
  },
  "settings.tgExpired": {
    om: "Liinkiin walquunnamtii kun yeroon isaa darbeera. Irra deebi'ii 'Telegram Walqunnamsiisi' cuqaasi.",
    en: "This connection link expired. Please click Connect Telegram to try again.",
  },
  "settings.tgNotConfigured": {
    om: "Bootni Telegram ammaaf hin qophoofne. Bulchaa quunnami.",
    en: "The Telegram bot is not configured yet. Please contact an administrator.",
  },
  "settings.tgNotConnectedTitle": {
    om: "Telegram Hin Walqunnamne",
    en: "Telegram Not Connected",
  },
  "settings.tgNotConnectedDesc": {
    om: "Beeksisa barbaachisaa JAG argachuuf 'Telegram Walqunnamsiisi' cuqaasii Telegram keessatti START jedhi.",
    en: "Your Telegram account is not connected yet. Click Connect Telegram and press START in Telegram to receive important JAG notifications.",
  },
  "settings.tgBannerText": {
    om: "Telegram kee hin walqunnamne. Beeksisa JAG argachuuf amma walqunnamsiisi.",
    en: "Telegram is not connected. Connect now to receive JAG notifications.",
  },
  "settings.tgLoadError": {
    om: "Haala Telegram fe'uu hin dandeenye. Irra deebi'ii yaali.",
    en: "Could not check your Telegram connection status. Please try again.",
  },

  "profile.notFound": {
    om: "Barataan kun hin jiru.",
    en: "This student doesn't exist.",
  },
  "profile.posts": { om: "maxxansa", en: "posts" },
  "profile.edit": { om: "Profaayila gulaali", en: "Edit profile" },
  "profile.tab.posts": { om: "Maxxansa", en: "Posts" },
  "profile.tab.photos": { om: "Suuraa", en: "Photos" },
  "profile.tab.saved": { om: "Olkaa'aman", en: "Saved" },
  "profile.tab.drafts": { om: "Wixinee", en: "Drafts" },
  "profile.empty": { om: "Asitti homtuu hin jiru.", en: "Nothing here yet." },

  "notifications.title": { om: "Beeksisa", en: "Notifications" },
  "notifications.emptyTitle": {
    om: "Beeksisa haaraa hin qabdu",
    en: "You're all caught up",
  },
  "notifications.emptyDesc": {
    om: "Jaallachuun fi yaadni haaraan asitti mul'atu.",
    en: "Likes, comments and replies show up here.",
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

  "about.title": {
    om: "Waa'ee JAG fi Seenaa Jaatanii Alii",
    en: "About JAG & Jatani Ali History",
  },
  "about.eyebrow": {
    om: "Waldaanna Barattootaa Dhaloota Jaatanii Alii",
    en: "Jatani Ali Generation Students Association",
  },
  "about.intro": {
    om: "JAG — Waldaanna Barattootaa Dhaloota Jaatanii Alii — hawaasa barattoota Yuunivarsiitii Haramayaa kan muuxannoo dhugaa walii qooduun dhaloota itti aanuuf karaa qajeelchudha. Waldaannan kun maqaa hogganaa beekamaa fi abbaa mul'ata barnootaa Shaalaqaa Jaatanii Alii Tandhuutiin kan moggaafame yoo ta'u, seenaan isaa miseensa JAG hundaaf fakkeenya naamusa, barnootaa fi tajaajila hawaasaati.",
    en: "JAG — the Jatani Ali Generation Students Association (Waldeenna Barattootaa Dhaloota Jaatanii Alii) — is a Haramaya University student community where honest lived experiences guide the next generation. Named after the visionary leader and education champion Major (Shaalaqaa) Jatani Ali Tandhu, his life stands as a moral and educational model for every JAG member.",
  },
  "about.factOriginLabel": { om: "Bakka Dhalootaa", en: "Birthplace" },
  "about.factOriginValue": {
    om: "Malbanaa, Boorana (Kibba Oromiyaa)",
    en: "Melbana, Borana (Southern Oromia)",
  },
  "about.factEraLabel": { om: "Bara Jireenyaa", en: "Life Span" },
  "about.factEraValue": {
    om: "1939/1942 – Adoolessa 2, 1992",
    en: "c. 1939/1942 – July 2, 1992",
  },
  "about.factEduLabel": { om: "Barnoota Jalqabaa", en: "Early Education" },
  "about.factEduValue": {
    om: "Mana Barumsaa Bultii Madhaanii Alam (1952)",
    en: "Medhane Alem Boarding School (1952)",
  },
  "about.factRoleLabel": { om: "Gahee Hoggansaa", en: "Public Leadership" },
  "about.factRoleValue": {
    om: "Shaalaqaa & Bulchaa Naannoo Booranaa",
    en: "Major (Shaalaqaa) & Governor of Borana",
  },
  "about.quote": {
    om: "“Ilmaan teessani barsiifadhaa!”",
    en: "“Ilmaan teessani barsiifadhaa!” — Educate your children!",
  },
  "about.quoteAttribution": {
    om: "Shaalaqaa Jaatanii Alii Tandhuu (1939–1992)",
    en: "Major Jatani Ali Tandhu (1939–1992)",
  },
  "about.quoteContext": {
    om: "Dhaamsa kana ollaa horsiisee bulaa, waltajjii abbootii Gadaa fi maatii hunda keessatti irra deddeebi'ee dubbachaa ture—sababni isaas barnoonni qabeenya ongee fi yeroon hin balleessine ta'uu isaa amanuu isaati.",
    en: "He repeated this call across pastoralist camps, elders' gatherings, and town meetings—convinced that education is the one wealth neither drought nor hardship can ever erase.",
  },
  "about.historyTitle": {
    om: "Seenaa Guutuu Shaalaqaa Jaatanii Alii Tandhuu",
    en: "Complete Biography of Major Jatani Ali Tandhu",
  },
  "about.historyLead": {
    om: "Seenaan Jaatanii Alii seenaa nama tokkoo qofa miti—seenaa akkamitti barataan maatii horsiisee bulaa keessaa bahe barnootaan of ijaaree, amanamummaadhaan ummata tajaajilee, mirgaa fi guddina dhaloota dhufuuf lubbuu isaa kenne agarsiisudha.",
    en: "Jatani Ali's story is more than a personal biography—it shows how a young student from a pastoralist community used education to build character, served the public with integrity, lifted entire communities, and ultimately gave his life for the dignity of his people.",
  },
  "about.stage1Period": { om: "1939 – 1951", en: "1939 – 1951" },
  "about.stage1Title": {
    om: "1. Dhalootaa fi Guddatinsa Malbanaa Keessatti",
    en: "1. Roots & Childhood in Melbana, Borana",
  },
  "about.stage1Body": {
    om: "Jaatanii Alii Tandhuu naannoo bara 1939–1942tti ganda Malbanaa, godina Booranaa keessatti maatii horsiisee bulaa biratti dhalate. Jireenya baadiyyaa, rakkoo bishaanii fi hanqina manneen barumsaa naannicha keessa ture ijaan argee guddate. Sirna bulchiinsa aadaa Gadaa Booranaa jalatti kabaja manguddoo, haqa dubbachuu, obsa fi itti gaafatamummaa hawaasaa barate.",
    en: "Born around 1939–1942 in Melbana in the Borana lowlands of southern Oromia, Jatani Ali grew up inside a pastoralist community shaped by the traditional Gadaa system. From childhood, he witnessed the daily realities of rural isolation, severe droughts, and the near-total absence of modern schools—experiences that planted a lifelong determination to expand opportunity for his people.",
  },
  "about.stage2Period": { om: "1952 – 1960moota", en: "1952 – 1960s" },
  "about.stage2Title": {
    om: "2. Dhaloota Barnoota Ammayyaa Jalqabe",
    en: "2. Breaking Barriers Through Modern Education",
  },
  "about.stage2Body": {
    om: "Jaataniin dhaloota Booranaa warra jalqabaa carraa barnoota ammayyaa argatan keessaa tokko ture. Bara 1952 irraa eegalee hiriyyaa isaa Aabba Taadhii Liiban waliin Finfinneetti Mana Barumsaa Bultii Madhaanii Alam (Medhane Alem Boarding School) seenee barnoota isaa cimsee hordofe. Qormaata fagaatanii barachuu mo'achuun Afaan Oromoo, Amaariffaa fi Ingiliffa sirriitti barate; boodas leenjii poolisii fi bulchiinsaatiin of gabbise.",
    en: "Jatani Ali belonged to the first pioneering cohort of Borana youth to leave home for formal schooling. Starting in 1952, alongside his lifelong friend Tadhi Liban, he attended the Medhane Alem Boarding School in Addis Ababa. Overcoming distance and cultural barriers, he mastered Afaan Oromo, Amharic, and English, excelled academically, and went on to complete professional police and administrative training.",
  },
  "about.stage3Period": { om: "1960moota – 1978", en: "1960s – 1978" },
  "about.stage3Title": {
    om: "3. Tajaajila Poolisii, Amanamummaa fi Eegumsa Daangaa",
    en: "3. Disciplined Public Service & Peacebuilding",
  },
  "about.stage3Body": {
    om: "Humna Poolisii Itoophiyaa keessatti naamusa cimaa fi hojii qulqulluun sadarkaa Shaalaqaatti (Major) gahe. Bulchiinsa poolisii Finfinnee fi Ministeera Dhimma Keessaa jalatti naannoolee akka Booranaa (Areeroo, Yaa'a Balloo fi Mooyyalee), Sidaamaa, Gaamoo Goofaa fi Iluu Abbaa Booraa keessatti tajaajile. Bara waraana 1977–1978 (1969–1970 A.L.I.) keessas hawaasa gosoota garaagaraa qindeessuun nageenya naannoo kibbaa eegsisuu fi waldhabdee Booranaa, Gujii, Gabraa fi ollaa gidduutti araaraan furuu irratti gahee olaanaa taphate.",
    en: "Serving with distinction in the Ethiopian Police Force, he earned the rank of Major (Shaalaqaa) and held senior responsibilities under the Ministry of Interior in Addis Ababa, Arero, Yabelo, Moyale, Sidama, Gamo Gofa, and Ilubabor. During the 1977–1978 border conflict, he organized diverse local communities to protect southern Ethiopia while consistently mediating peace and brotherhood among Borana, Guji, Gabra, Arsi, and neighboring groups.",
  },
  "about.stage4Period": { om: "1978 – 1991", en: "1978 – 1991" },
  "about.stage4Title": {
    om: "4. Bulchaa Naannoo Booranaa: Barnoota, Bishaan fi Misooma",
    en: "4. Transformational Governance in Borana",
  },
  "about.stage4Body": {
    om: "Yeroo Bulchaa Naannoo Bulchiinsa Booranaa turetti, aangootti dhimma bahee of gabbisuu osoo hin taane jireenya ummataa jijjiiruuf hojjete. Manneen barumsaa jalqabaa baadiyyaa keessatti ijaarsisee ijoolleen horsiisee bulaa akka baratan taasise; barattoota fagaatanii dhufaniif magaalaa keessatti mana bultii (hostel) qopheesse. Rakkoo ongee hir'isuuf haroowwan bishaanii (haroowwan) hedduu qochisiise, dirreewwan ispoortii, baankii, gabaa fi bu'uuraalee misoomaa hedduu babal'ise. Malaammaltummaa irraa qulqulluu ta'uun, Abbootii Gadaa fi hawaasa waliin mar'achuun fakkeenya bulchiinsa gaarii ta'e.",
    en: "As Governor of the Borana Administrative Region, Jatani Ali treated public office as a sacred duty to ordinary families. He mobilized rural communities to construct primary schools near settlements and built student hostels in towns like Yabelo so pastoralist youth would not drop out. To fight recurring drought, he oversaw the digging of numerous water ponds (haroowwan), expanded banks, ranches, markets, and stadiums, and governed with rare personal integrity—always listening directly to elders, Abbaa Gadaa leaders, and youth.",
  },
  "about.stage5Period": {
    om: "1991 – Adoolessa 2, 1992",
    en: "1991 – July 2, 1992",
  },
  "about.stage5Title": {
    om: "5. Ejjennoo Haqaa, Godaansa fi Wareegama",
    en: "5. Stand for Justice, Exile & Martyrdom",
  },
  "about.stage5Body": {
    om: "Jijjiirama siyaasaa bara 1991 booda, mirgaa fi kabaja ummata isaa irratti garaa hin laafin; faayidaa dhuunfaatiif ejjennoo isaa hin gurgurre. Sababa kanaaf gara Keeniyaatti baqachuuf dirqamee, Adoolessa 2, 1992tti magaalaa Naayiroobii keessatti shiraan ajjeefame. Seenaan isaa kitaaba hiriyyaa isaa Aabba Taadhii Liiban barreesse 'Jatani Ali Tandhu: Life & Legacy of a Borana Statesman' keessatti galmaa'eera; soodduun yaadannoo isaa magaalaa Yaa'a Ballootti (Soodduu Jaatanii Alii) dhaabbatee, dhaabbanni Jatani Ali Foundation mul'ata isaa itti fufsiisaa jira.",
    en: "After the political shift of 1991, his unwavering defense of his people's dignity and refusal to compromise for personal gain made him a target. Forced into exile in Kenya, he was assassinated in Nairobi on July 2, 1992. Honored across Borana and Oromia as a courageous statesman and martyr (gooticha), his life story was chronicled by Tadhi Liban in 'Jatani Ali Tandhu: Life & Legacy of a Borana Statesman,' commemorated at the Soodduu Jaatanii Alii monument in Yabelo, and sustained by the Jatani Ali Foundation.",
  },
  "about.adviceTitle": {
    om: "Akkamitti Barnoota Gorsaa Ture? (Gorsa Isaa Barnoota Irratti)",
    en: "How He Advised People to Learn & Prepare for the Future",
  },
  "about.adviceIntro": {
    om: "Jaatanii Alii barnoota akka waa xiqqaatti osoo hin taane, akka furmaata jireenyaa fi lubbuu hawaasaatti ilaalaa ture. Yeroo naannoo Booranaa keessa deemu, manguddootaa fi maatii bira taa'ee Afaan Oromoo ifaa ta'een akkas jedhee gorsaa ture: 'Loon kumaa fi kumaatamni rooba dhabuu fi ongeen guyyaa tokkotti dhumuu danda'a; barnoonni sammuu ilmaan keessanii keessa jiru garuu yoomiyyuu hin badu.' Ijoollee dhiiraa fi dubaraa walqixa mana barumsaa akka ergan jajjabeessaa, mana bultii barattootaa daawwachaa, barattoota yuunivarsiitii immoo beekumsa argataniin deebi'anii rakkina hawaasa isaanii akka furan kakaasaa ture. Gorsi isaa kun 'Waan Gurguddoo Sadii' jedhamee beekama:",
    en: "Jatani Ali viewed education not as a luxury, but as survival and liberation for marginalized communities. Traveling from village to village, he spoke plainly to pastoralist parents: 'Thousands of cattle can be lost in a single drought, yet the knowledge inside your child's mind can never be taken away.' He urged families to enroll both sons and daughters, personally checked on student dormitories and starter schools, and challenged university students to return with skills in science, water, health, and leadership. His core teachings are remembered as the Three Great Pillars of Advice (Waan Gurguddoo Sadii):",
  },
  "about.pillar1Title": {
    om: "1. “Ilmaan teessani barsiifadhaa”",
    en: "1. “Educate Your Children”",
  },
  "about.pillar1Desc": {
    om: "Ijoollee hundumaa—dhiiraas ta'e dubaraa—osoo hin addaan kutin barsiisaa. Barataan tokko yoo barate ofiis ni gargaara, maatii isaa ni qajeelcha, hawaasa guutuu dukkana wallaalummaa keessaa baasa.",
    en: "Keep every boy and girl in school through higher education. One educated young person uplifts their family, guides younger students, and solves real community challenges.",
  },
  "about.pillar2Title": {
    om: "2. “Diratti mana jaarradhaa”",
    en: "2. “Build Permanent Homes in Towns”",
  },
  "about.pillar2Desc": {
    om: "Magaalotaa fi bakka manni barumsaa, buufanni fayyaa fi tajaajilli jirutti qubsuma dhaabbataa ijaarrachuun ijoolleen barnoota isaanii osoo hin addaan kutin akka xumuran haala mijeessa.",
    en: "Establish permanent homes near schools, clinics, and civic centers so families gain stability and children are never forced to abandon school during seasonal migration.",
  },
  "about.pillar3Title": {
    om: "3. “Beesee baankii naqadhaa”",
    en: "3. “Save Your Wealth in Banks”",
  },
  "about.pillar3Desc": {
    om: "Qabeenya loon qofa irratti hin rarraasinaa; maallaqa baankii keessatti qusachuun yeroo ongee fi balaa maatii baraaruuf, akkasumas baasii barnoota ilmaan keessanii itti fufsiisuuf wabii cimaa ta'a.",
    en: "Do not leave all family security exposed to drought; safeguard earnings in banks so households remain resilient and can continuously support their children's education.",
  },
  "about.modelTitle": {
    om: "Fakkeenya Miseensa JAG Hundaaf (Maal Irraa Baranna?)",
    en: "A Model for Every JAG Member: Four Commitments",
  },
  "about.modelLead": {
    om: "Seenaan Jaatanii Alii yaadannoo kaleessaa qofa miti—seera naamusaati kan miseensi Waldaanna Barattootaa Dhaloota Jaatanii Alii (JAG) hundi Yuunivarsiitii Haramayaa keessattis ta'e erga eebbifamee booda hordofu:",
    en: "Jatani Ali's history is not just a story from the past—it is a living code of character and purpose for every member of the Jatani Ali Generation Students Association at Haramaya University and beyond:",
  },
  "about.model1Title": {
    om: "Cimina Barnootaa fi Kaayyoo",
    en: "1. Academic Discipline & Purpose",
  },
  "about.model1Desc": {
    om: "Carraa barnootaa har'a arganne wareegamaa fi gorsa isaa irraa akka dhufe beekuun, yeroo keenya qisaasessuu dhiisnee qo'annoo keenya irratti cichuudhaan milkaa'ina qulqulluu galmeessisuu.",
    en: "Honor the struggle that opened university doors by studying with discipline, avoiding distractions, pursuing high academic standards, and completing your degree with integrity.",
  },
  "about.model2Title": {
    om: "Barataa Haaraa Qajeelchuu fi Deeggaruu",
    en: "2. Mentoring & Lifting Fellow Students",
  },
  "about.model2Desc": {
    om: "Akkuma inni mana bultii fi mana barumsaa ijaaree barattoota qarqaare, miseensonni JAG muuxannoo waggaa 1ffaa, filannoo muummee fi fooyya'iinsa GPA walii qooduun obbolaa isaanii duuba dhufan qajeelchu.",
    en: "Just as he built hostels and schools for rural students, senior JAG members actively guide newcomers through first-year life, department choices, and GPA challenges so nobody fails alone.",
  },
  "about.model3Title": {
    om: "Amanamummaa, Gad-of-qabuu fi Tokkummaa",
    en: "3. Integrity, Humility & Unity",
  },
  "about.model3Desc": {
    om: "Gargar qoqqooduu, soba fi ofittummaa irraa fagaachuu; kabajaa fi jaalalaan barattoota naannoo fi muummee hundaa walitti fiduun waldaanna nagaa fi obbolummaa ijaaruu.",
    en: "Reject division, dishonesty, and selfishness. Build a united, respectful student brotherhood and sisterhood across all backgrounds—just as he built peace across diverse communities.",
  },
  "about.model4Title": {
    om: "Eebba Boodas Hawaasa Tajaajiluu",
    en: "4. Service Beyond Graduation",
  },
  "about.model4Desc": {
    om: "Barnoonni of qofaaf osoo hin taane hawaasa jijjiiruuf akka ta'e hubachuun, beekumsaa fi dandeettii qabnuun maatii, naannoo fi dhaloota dhufu tajaajiluuf of qopheessuu.",
    en: "Remember that a degree is not for personal pride alone—carry your skills back into communities, workplaces, and classrooms to create opportunities for the next generation.",
  },
  "about.jagConnectionTitle": {
    om: "Mul'anni Isaa JAG Keessatti Akkamitti Itti Fufa?",
    en: "How JAG Carries His Vision Forward Today",
  },
  "about.jagConnectionBody": {
    om: "Waldaannan Barattootaa Dhaloota Jaatanii Alii (JAG) Yuunivarsiitii Haramayaatti maqaa isaa kabajamaan kan ijaarame gorsa isaa 'Ilmaan teessani barsiifadhaa!' jedhu hojii qabatamaatti jijjiiruufidha. Barattoonni muuxannoo isaanii barreessuu, yaada walii kennuu fi wal deeggaruudhaan barataan kamiyyuu gargaarsa malee akka hin hafne taasisu—dhaloota barate, tokkoomaa fi biyyaaf bu'aa buusu ijaaruuf.",
    en: "At Haramaya University, the Jatani Ali Generation (JAG) Students Association turns 'Ilmaan teessani barsiifadhaa!' into daily action. By writing honest guides, supporting one another through campus challenges, and pooling mutual contributions, JAG ensures no student walks alone—forging the educated, united generation Jatani Ali envisioned.",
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
  "about.howLead": {
    om: "Hawaasa JAG keessatti hirmaachuuf tarkaanfiiwwan ifaa arfan kana hordofi:",
    en: "Follow these four clear steps to participate and help others in the JAG community:",
  },
  "about.portraitAlt": {
    om: "Suuraa yaadannoo Kumaalaa Jaatanii Alii Tandhuu (Shaalaqaa)",
    en: "Commemorative portrait of Major (Shaalaqaa) Jatani Ali Tandhu",
  },
  "about.privacy": {
    om: "Iccitii & seera (Privacy & Terms)",
    en: "Privacy & terms",
  },
  "about.privacyLead": {
    om: "Waldaannan Barattootaa JAG iccitii odeeffannoo barattootaa ni kabaja; seera ifaa fi qulqulluun waliin hojjechuu jajjabeessa:",
    en: "JAG Students Association respects every member's privacy and keeps clear, transparent rules for how this platform works:",
  },
  "about.privacySec1Title": {
    om: "1. Odeeffannoo Walitti Qabnu",
    en: "1. Information We Collect",
  },
  "about.privacySec1Body": {
    om: "Yeroo galmooftu maqaa guutuu, lakkoofsa bilbilaa fi jecha iccitii iccitumaan kuufamu ni galchita; akkasumas yuunivarsiitii, muummee, waggaa barnootaa fi seenaa dhuunfaa (bio) itti dabaluu dandeessa. Maxxansa, suuraa, yaada fi yoo fedhii keetiin Telegram walqunnamsiiste iddoo kaffaltii seemisteeraa ni galmeessina.",
    en: "When you join, we store your full name, phone number, and securely hashed password, plus optional profile details such as university, department, academic year, and bio. We also store the posts, photos, and comments you publish, and—if you choose to link Telegram—your Telegram notification status and semester contribution records.",
  },
  "about.privacySec2Title": {
    om: "2. Iccitii Lakkoofsa Bilbilaa & Mul'ata Profaayilaa",
    en: "2. Phone Privacy & Profile Visibility",
  },
  "about.privacySec2Body": {
    om: "Lakkoofsi bilbila keetii seenuu (login) fi quunnamtii bulchiinsa waldaannaa qofaaf tajaajila—barattoota biroo fi fuula hawaasaa irratti matumaa hin mul'atu. Maqaan, yuunivarsiitiin, muummeen, waggaan barnootaa fi muuxannoon ati maxxansite qofti miseensotaaf mul'atu.",
    en: "Your phone number is used strictly for signing in and official association administration—it is never shown publicly or to other students. Only your display name, university, department, academic year, bio, and published experiences are visible on the community site.",
  },
  "about.privacySec3Title": {
    om: "3. Itti Gaafatamummaa Miseensaa & Seera Fayyadamaa",
    en: "3. Member Responsibilities & Terms of Use",
  },
  "about.privacySec3Body": {
    om: "Muuxannoo dhugaa fi kabaja qabu qofa qoodi; dubbiin jibbaa, rakkisuun, spam fi qormaata sobaan darbuuf gargaaru dhorkaadha. Jecha iccitii kee dhoksi; yoo bulchaan jecha iccitii yeroo siif kenne battalumatti jijjiiri. Maxxansa kee yeroo kamiyyuu gulaaluu ykn haquu dandeessa; bulchaan maxxansa seera cabsu haquu danda'a.",
    en: "Share truthful, respectful student experiences—hate speech, harassment, spam, and exam cheating are prohibited. Keep your password confidential and update any admin-issued temporary password immediately upon login. You may edit or delete your own posts at any time, and administrators may remove content that violates community guidelines.",
  },
  "about.privacySec4Title": {
    om: "4. Gumaacha Seemisteeraa, Donate & Telegram",
    en: "4. Contributions, Donations & Telegram Alerts",
  },
  "about.privacySec4Body": {
    om: "Kaffaltiin seemisteeraa fi gumaachi fedhii (Donate) harkaan bulchaa waldaannaatiin mirkanaa'u. Barattoonni eebbifaman (Graduated) yaadachiisa kaffaltii seemisteeraa dirqamaa irraa bilisa ta'u. Yeroo barbaaddetti Settings keessatti ykn Telegram irratti /stop barreessuun beeksisa dhaabuu dandeessa.",
    en: "Semester contributions and voluntary donations are verified manually by JAG administrators. Graduated students are automatically excluded from mandatory semester payment reminders. You can pause or unlink Telegram notifications at any time via /stop in the bot or in your Settings page.",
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
  "admin.kpiPaid": {
    om: "Mirkanaa'e",
    en: "Confirmed",
  },
  "admin.kpiUnpaid": {
    om: "Hin Kaffalin",
    en: "Unpaid",
  },
  "admin.kpiBalance": {
    om: "Haftee Maallaqaa",
    en: "Balance",
  },
  "admin.kpiTotalPaid": {
    om: "Waliigala Kaffalame",
    en: "Total Paid",
  },
  "admin.kpiWithdrawn": {
    om: "Baasii",
    en: "Withdrawn",
  },
  "admin.withdrawBtn": {
    om: "Maallaqa Baasi",
    en: "Withdraw",
  },
  "admin.withdrawTitle": {
    om: "Amma Baasi & Sababa",
    en: "Withdraw Now",
  },
  "admin.withdrawAmount": {
    om: "Hanga baafamu (ETB)",
    en: "Withdraw amount (ETB)",
  },
  "admin.withdrawReason": {
    om: "Sababa baasii",
    en: "Withdraw reason",
  },
  "admin.withdrawReasonPlaceholder": {
    om: "Fkn: Qophii barattootaa, maxxansa, gargaarsa…",
    en: "e.g. Student support, event supplies, printing…",
  },
  "admin.withdrawSubmit": {
    om: "Amma Baasi",
    en: "Withdraw Now",
  },
  "admin.withdrawHistory": {
    om: "Seenaa Baasii",
    en: "Withdraw History",
  },
  "admin.withdrawFilterAll": {
    om: "Guyyaa hunda",
    en: "All dates",
  },
  "admin.withdrawFilterDate": {
    om: "Guyyaa murtaa'e",
    en: "Specific date",
  },
  "admin.withdrawFilterRange": {
    om: "Daangaa guyyaa",
    en: "Date range",
  },
  "admin.withdrawDownloadPdf": {
    om: "PDF Buufadhu",
    en: "Download PDF",
  },
  "admin.withdrawEmpty": {
    om: "Baasiin galmaa'e hin jiru.",
    en: "No withdrawals matching this filter.",
  },
  "admin.kpiSubscribers": {
    om: "Fayyadamtoota Bootaa Hojii Irraa",
    en: "Active Bot Subscribers",
  },
  "admin.paymentSharedNote": {
    om: "Herregoonni Karaalee Kaffaltii keessatti galmaa'an qophii Donate fi yaadachiisa Telegram irratti kallattiin fayyadamu.",
    en: "Accounts registered under Payment Methods are automatically used for both Donate and Telegram reminders.",
  },
  "admin.pmTitle": {
    om: "Karaalee Kaffaltii",
    en: "Payment Methods",
  },
  "admin.pmMethodName": {
    om: "Maqaa baankii / karaa",
    en: "Bank / Method name",
  },
  "admin.pmAccountNumber": {
    om: "Lakkoofsa herregaa / bilbilaa",
    en: "Account / Phone number",
  },
  "admin.pmAccountHolder": {
    om: "Maqaa abbaa herregaa (yoo jiraate)",
    en: "Account holder name (optional)",
  },
  "admin.pmAmount": {
    om: "Hanga gumaacha idilee (ETB)",
    en: "Default contribution amount (ETB)",
  },
  "admin.pmInstructions": {
    om: "Qajeelfama kaffaltii",
    en: "Payment instructions",
  },
  "admin.pmAddBtn": {
    om: "+ Karaa kaffaltii biraa dabali",
    en: "+ Add another payment method",
  },
  "admin.pmRemoveBtn": { om: "Haqi", en: "Remove" },
  "admin.pmSaveBtn": {
    om: "Karaalee kaffaltii olkaa'i",
    en: "Save Payment Methods",
  },
  "admin.pmSaving": { om: "Olkaa'amaa jira…", en: "Saving…" },
  "admin.pmSaved": {
    om: "Karaaleen kaffaltii gumaacha seemisteeraa fi Donatef olkaa'amaniiru.",
    en: "Payment methods saved for both semester contributions and Donate.",
  },
  "admin.pmValidation": {
    om: "Yoo xiqqaate karaa kaffaltii tokko maqaa fi lakkoofsa herregaa sirrii waliin galchi.",
    en: "Enter at least one payment method with a name and account number.",
  },
  "admin.pwResetTitle": {
    om: "Miseensa",
    en: "Member",
  },
  "admin.pwResetSearch": {
    om: "Maqaa, bilbila, muummee ykn @username barbaadi…",
    en: "Search name, phone, department or @username…",
  },
  "admin.pwResetTempLabel": {
    om: "Jecha iccitii yeroo (duwwaa yoo dhiiste ofumaan uumama)",
    en: "Temporary password (leave blank to auto-generate)",
  },
  "admin.pwResetSendBtn": {
    om: "Ofumaan uumi & Telegram irratti ergi",
    en: "Auto-reset & Send via Bot",
  },
  "admin.pwResetSetBtn": {
    om: "Jecha iccitii ofumaan qopheessi",
    en: "Auto-generate Temp Password",
  },
  "admin.pwResetSending": { om: "Qophaa'aa jira…", en: "Updating…" },
  "admin.pwResetSent": {
    om: "Jechi iccitii haaromee Telegram irratti ergameera. Miseensi yeroo seenu jijjiiruu qaba.",
    en: "Password updated and sent via Telegram. Member must change it on next sign-in.",
  },
  "admin.pwResetManualDone": {
    om: "Jechi iccitii yeroo qophaa'eera. Miseensaaf kenni—yeroo seenu battalumatti jijjiiruu qaba.",
    en: "Temporary password set. Share it with the member—they will be required to change it on login.",
  },
  "admin.pwResetCreatedBoxTitle": {
    om: "Jecha iccitii yeroo qophaa'e:",
    en: "Temporary password created:",
  },
  "admin.pwResetViaBotNote": {
    om: "Karaa Telegram ergameera. Asittis koppii gochuu dandeessa.",
    en: "Delivered via Telegram bot. You can also copy it below.",
  },
  "admin.pwResetDirectNote": {
    om: "Telegram waan hin qunnamneef jecha iccitii kana koppii gootee miseensaaf ergi.",
    en: "Telegram is not linked, so copy this one-time password and share it directly with the member.",
  },
  "admin.pwResetCopyPw": { om: "Koppii godhi", en: "Copy" },
  "admin.pwResetCopiedPw": {
    om: "Jechi iccitii yeroo koppii ta'eera",
    en: "Temporary password copied",
  },
  "admin.pwResetDismiss": { om: "Dhoksi", en: "Dismiss" },
  "admin.pwResetPendingBadge": {
    om: "Jijjiirraa Eegaa Jira",
    en: "Password Reset Pending",
  },
  "admin.pwResetLinked": { om: "Telegram Qunnameera", en: "Bot Linked" },
  "admin.pwResetNotLinked": {
    om: "Telegram Hin Qunnamne",
    en: "Not Linked",
  },
  "admin.membersFilterYear": {
    om: "Waggaa barnootaa:",
    en: "Academic year:",
  },
  "admin.membersAllYears": {
    om: "Waggaa hunda",
    en: "All academic years",
  },
  "admin.membersFilterStatus": {
    om: "Haala kaffaltii:",
    en: "Payment filter:",
  },
  "admin.membersStatusAll": { om: "Miseensota hunda", en: "All members" },
  "admin.membersStatusPaid": { om: "Kan kaffalan (Paid)", en: "Paid" },
  "admin.membersStatusUnpaid": {
    om: "Kan hin kaffalin (Eebbifamaa malee)",
    en: "Unpaid (excl. Graduated)",
  },
  "admin.membersStatusPending": {
    om: "Mirkaneessa eegaa jiran",
    en: "Pending verification",
  },
  "admin.membersStatusGraduated": {
    om: "Eebbifamtoota (Bilisa)",
    en: "Graduated (Exempt)",
  },
  "admin.membersDownloadPdf": {
    om: "PDF buufadhu",
    en: "Download PDF",
  },
  "admin.membersClearFilters": {
    om: "Qulqulleessi",
    en: "Clear filters",
  },
  "admin.membersEditBtn": {
    om: "Gulaali",
    en: "Edit",
  },
  "admin.membersCancelEdit": { om: "Dhiisi", en: "Cancel" },
  "admin.membersSaveEdit": { om: "Jijjiirama olkaa'i", en: "Save changes" },
  "admin.membersSavingEdit": { om: "Olkaa'amaa jira…", en: "Saving…" },
  "admin.membersUpdated": {
    om: "Odeeffannoon miseensaa milkaa'inaan haaromfameera.",
    en: "Member account updated.",
  },
  "admin.membersDeleteBtn": { om: "Haqi", en: "Delete" },
  "admin.membersDeleteConfirmBtn": {
    om: "Eeyyee, dhugumaan haqi",
    en: "Confirm delete",
  },
  "admin.membersDeletePrompt": {
    om: "Akkaawuntii fi maxxansa miseensa kanaa guutummaatti haquu barbaaddaa? Deebisuun hin danda'amu.",
    en: "Permanently delete this user account and all their posts? This cannot be undone.",
  },
  "admin.membersDeleting": { om: "Haqamaa jira…", en: "Deleting…" },
  "admin.membersDeleted": {
    om: "Akkaawuntiin miseensaa guutummaatti haqameera.",
    en: "Member account permanently deleted.",
  },
  "admin.membersAdminBadge": { om: "Bulchaa", en: "Admin" },
  "admin.membersYouBadge": { om: "Ati", en: "You" },
  "admin.membersGraduatedExempt": {
    om: "Eebbifamaa · Yaadachiisa kaffaltii irraa bilisa",
    en: "Graduated · Exempt from fee reminders",
  },
  "admin.membersPhone": { om: "Lakkoofsa bilbilaa", en: "Phone number" },
  "admin.membersFullName": { om: "Maqaa guutuu", en: "Full name" },
  "admin.membersUniversity": { om: "Yuunivarsiitii", en: "University" },
  "admin.membersDepartment": { om: "Muummee (Department)", en: "Department" },
  "admin.membersYear": { om: "Waggaa barnootaa", en: "Academic year" },
  "admin.membersNewPasswordOpt": {
    om: "Jecha iccitii haaraa (dirqama miti; duwwaa yoo dhiiste hin jijjiiramu)",
    en: "New temporary password (optional — leave blank to keep current)",
  },
  "admin.membersEmpty": {
    om: "Miseensonni ulaagaa kana guutan hin argamne.",
    en: "No members match the selected filters.",
  },
  "admin.bannersTitle": {
    om: "Suuraawwan Baanarii Fuula Duraa",
    en: "Home Banner Images",
  },
  "admin.bannersAddBtn": {
    om: "Suuraa baanarii dabali",
    en: "Add Banner Image",
  },
  "admin.bannersUploading": {
    om: "Ol-kaafamaa jira…",
    en: "Uploading…",
  },
  "admin.bannersIntervalLabel": {
    om: "Sekondii tokko tokkoon jijjiiramu (sek.)",
    en: "Switch slide every (seconds)",
  },
  "admin.bannersIntervalSave": {
    om: "Sekondii olkaa'i",
    en: "Save interval",
  },
  "admin.bannersIntervalSaved": {
    om: "Yeroon jijjiirraa baanarii olkaa'ameera.",
    en: "Banner rotation interval updated.",
  },
  "admin.bannersAdded": {
    om: "Suuraan baanarii dabalameera.",
    en: "Banner image added.",
  },
  "admin.bannersDeleted": {
    om: "Suuraan baanarii haqameera.",
    en: "Banner image removed.",
  },
  "admin.bannersDefaultNote": {
    om: "Suuraan baanarii dabalataa hin jiru; yeroo ammaa suuraan durtii JAG mul'ataa jira.",
    en: "No custom banner images yet — the default JAG banner is currently shown.",
  },
  "admin.adminsTitle": {
    om: "Bulchitoota (Admins)",
    en: "Administrators",
  },
  "admin.adminsDesc": {
    om: "Bulchitoota barbaachisan (3 ol dabalatee) dabali ykn bulchaa duraanii gara miseensa idileetti jijjiiri.",
    en: "Add as many administrators as needed (more than 3 supported) or change any other administrator back to a member.",
  },
  "admin.adminsAddPlaceholder": {
    om: "Bulchaa gochuuf maqaa ykn bilbilaan barbaadi…",
    en: "Search member by name or phone to add as admin…",
  },
  "admin.adminsMakeAdmin": {
    om: "Bulchaa Godhi",
    en: "Add Admin",
  },
  "admin.adminsSetMember": {
    om: "Gara Miseensaatti Jijjiiri",
    en: "Change to Member",
  },
  "admin.adminsPromoted": {
    om: "Miseensi gara bulchaatti dabalameera.",
    en: "Member added as administrator.",
  },
  "admin.adminsDemoted": {
    om: "Bulchaan gara miseensa idileetti jijjiirameera.",
    en: "Administrator changed to regular member.",
  },
  "admin.adminsNoCandidates": {
    om: "Miseensonni biroon bulchaa ta'uu danda'an hin argamne.",
    en: "No matching members available to add as admin.",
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
  lang: "en",
  setLang: () => {},
  t: (k) => dict[k].en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "om" || saved === "en") {
      setLangState(saved);
      document.documentElement.lang = saved;
    } else {
      document.documentElement.lang = "en";
    }
  }, []);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
    document.documentElement.lang = l;
  }, []);
  const t = (k: TKey) => dict[k][lang];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
