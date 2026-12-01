// 旅行メモ 紹介ページ
// 言語切替 (ja / en) ／ scroll ヘッダ ／ fade-in ／ ripple ／ parallax
// （パズルちゃんの script.js を踏襲）
//
// 日本語は index.html に書いてあるものをそのまま使う（読み込んだときに data-i18n-key ごとに覚えておく）。
// ここに持つのは英語だけ。日本語を二か所に書くと、片方だけ直して食い違うため。
//
// 訳文は、アプリの en.lproj/Localizable.strings にあるものはそれに合わせてある
//（アプリ名 Travel Memo、Trip Card、Stamp Book など）。ここで訳し直すと呼び名がアプリと食い違う。

const translations = {
  ja: {}, // index.html から読み込む（captureJapanese）
  en: {
    page_title: "Travel Memo - Plans and memories, all on one map",
    meta_description:
      "Travel Memo is an iPhone app for planning trips by placing pins on a map, keeping your packing list, costs, photos and memories in one place. On the road it shows what is next; afterwards your memories and stamps stay with you. No sign-in, and your records stay on your device.",

    app_name: "Travel Memo",
    nav_journey: "How it works",
    nav_features: "Features",
    nav_download: "Download",
    nav_privacy: "Privacy",
    nav_contact: "Contact",

    hero_kicker: "A cute little trip planner",
    hero_title_line1: "Plans and memories,",
    hero_title_line2: "all on one map.",
    hero_description:
      "Line up the places you want to go on a map and your trip plan takes shape — with your packing list, costs and photos alongside. On the road you always know what is next, and when you are home your memories and stamps stay. Now and then, a little turtle celebrates with you.",
    hero_cta_download: "Download",
    hero_cta_journey: "See how it works",

    journey_title: "From the first plan to the last memory",
    journey_lead:
      "Make one trip and everything carries on inside it — from planning, to the trip itself, to looking back once you are home.",
    journey_before_step: "Before",
    journey_before_title: "Plan on the map",
    journey_before_text:
      "Pick a destination and dates, then add places by searching or by long-pressing the map. Each day gets its own pin colour and route, so the flow of the day is clear at a glance.",
    journey_during_step: "During",
    journey_during_title: "Always know what is next",
    journey_during_text:
      "On departure day you pass through the ticket gate and you are off. Your next plan always sits below the map — tap “Arrived!” when you get there. Running late? Push the rest of the day back 30 minutes in one go.",
    journey_after_step: "After",
    journey_after_title: "Kept as a memory",
    journey_after_text:
      "Finished trips become Memories. Look back over the places and photos, and make a Trip Card to save. Your prefectures visited and stamps keep growing too.",

    features_title: "Features",
    feature_map_title: "Plans on the map",
    feature_map_text:
      "Each plan sits on the map with its day, time, type, note and URL. Switch between the map and a list whenever you like.",
    feature_packing_title: "Packing list and costs",
    feature_packing_text:
      "Build your packing list from suggestions and run a last check before you leave. Record what you spend on each trip, too.",
    feature_transit_title: "Directions in a tap",
    feature_transit_text:
      "Open the way from one plan to the next in Google Maps, Apple Maps or Yahoo! Transit.",
    feature_photo_title: "Photos and notes",
    feature_photo_text:
      "Keep a photo and a few words for each place you visit. Unplanned detours can be added afterwards.",
    feature_card_title: "Trip Card",
    feature_card_text:
      "After the trip, make a single image with your map and photos. Save it to Photos or send it straight away.",
    feature_stamp_title: "Stamp Book and prefectures",
    feature_stamp_text:
      "First trip, early bird, detour expert… the more you travel, the more stamps you collect. The prefectures you have visited fill in on a map grid.",
    feature_notify_title: "Departure and plan reminders",
    feature_notify_text:
      "Reminders a few days before you leave, on the morning of departure, and shortly before each plan. Choose when in settings.",
    feature_share_title: "Share your plans",
    feature_share_text:
      "Send your plans to travel companions as a link. Whoever receives it can add the trip as their own.",
    feature_widget_title: "Home Screen widget",
    feature_widget_text:
      "Keep the days until your next trip — or, during a trip, your next plan — on your Home Screen.",
    feature_icloud_title: "Back up to iCloud",
    feature_icloud_text:
      "Keep your trips and stamps in iCloud and carry on from where you left off on a new phone. Using it is up to you.",
    feature_privacy_title: "No sign-in needed",
    feature_privacy_text:
      "No account, no registration. Your trips and photos are stored on your own device.",
    feature_language_title: "Japanese and English",
    feature_language_text:
      "The app speaks Japanese and English, and follows your iPhone's language setting.",

    download_title: "Download",
    download_heading: "Get it on the App Store",
    download_subheading: "For iPhone with iOS 26.0 or later.",
    download_button: "Download on the App Store",
    download_requirements_title: "Requirements",
    download_requirements_ios: "iOS 26.0 or later",
    download_requirements_devices: "iPhone / portrait",
    download_requirements_language: "Japanese, English",
    download_requirements_price: "Free download",
    download_requirements_iap: "No in-app purchases",

    privacy_title: "Privacy Policy",
    privacy_handling_heading: "How we handle personal information",
    privacy_handling_text:
      "Travel Memo (“the app”) respects your privacy and is built to protect your personal information. The app requires no account registration, and the developer operates no server.",
    privacy_collect_heading: "Information we handle",
    privacy_collect_text:
      "The app handles only the trip records you enter (destination, dates, plan places and locations, times, notes, URLs, packing list, costs, travel companions and reflections), the photos you attach to plans, the stamps you have earned, and your settings — all of which stay on your device. The developer never receives them, and the developer runs no usage analytics. Google AdMob may collect information to serve ads, as described below.",
    privacy_storage_heading: "Storage",
    privacy_storage_text:
      "Trip records and stamps are stored in a file on your device, photos in the app's own area on your device, and settings (the turtle's name, notifications and so on) in on-device storage (UserDefaults). The Home Screen widget receives only the destination, dates and next plan of upcoming trips, passed on the device itself.",
    privacy_location_heading: "Location",
    privacy_location_text:
      "Location is used only to show where you are on the map, and only while you are using the app. It is never recorded or sent anywhere. If you do not allow it, everything except showing your current location works as usual.",
    privacy_photos_heading: "Photos",
    privacy_photos_text:
      "Only the photos you choose are brought into the app. Permission to add to your photo library is asked only when you save a Trip Card. Photos you bring in are stored on your device and never sent anywhere.",
    privacy_icloud_heading: "iCloud",
    privacy_icloud_text:
      "Only if you enable iCloud backup in settings, your trip records (excluding photos) and stamps are stored in the iCloud key-value store and synced between devices signed in to the same Apple Account. That sync happens entirely within Apple's iCloud, and the developer cannot see its contents. Photos and settings are not synced; they stay on the device where you made them.",
    privacy_ads_heading: "Ads",
    privacy_ads_text:
      "The app shows ads through Google AdMob. To deliver ads and measure how they perform, AdMob may collect information such as your advertising identifier (IDFA), approximate region, and device type. What is collected and how it is used follows Google's privacy policy. If you choose “Ask App Not to Track” on the tracking prompt, your IDFA is not used and you will not see personalised ads (you will still see ads). You can change this at any time in the iPhone Settings app under Privacy & Security → Tracking. Your trip records and photos are never used for ads.",
    privacy_network_heading: "Network use",
    privacy_network_text:
      "The app does not send your records to the developer's servers. The only network use is with Apple's services to show maps and search for places (what you search for is sent to Apple), with Google's services to deliver ads, and with Apple's services if you enable iCloud backup. When you look up directions, the app opens the maps or transit app or site you choose and passes it the plan's place (name and location).",
    privacy_share_heading: "Sharing your plans",
    privacy_share_text:
      "When you use the share button on a trip (Share plans), the trip's destination, dates and plans (excluding photos, costs, packing list, travel companions and reflections) are written into the link itself and sent the way you choose. The link's contents are not stored on any server. Anyone who receives the link can read what is in it.",
    privacy_notifications_heading: "Notifications",
    privacy_notifications_text:
      "Departure and plan reminders are local notifications scheduled entirely on your device. Nothing is sent to a server for them. If you do not allow notifications, every other feature works as before.",
    privacy_delete_heading: "Deleting your data",
    privacy_delete_text:
      "Settings → Delete all data in the app, or deleting the app, removes the records, photos and settings stored on your device. If you use iCloud backup, you can delete the iCloud copy from the iOS Settings app.",
    privacy_children_heading: "Children",
    privacy_children_text:
      "The app is suitable for any age. The developer collects no personal information and there are no in-app purchases. The app does show ads.",
    privacy_contact_heading: "Contact",
    privacy_contact_text_before: "For questions about this privacy policy, please ",
    privacy_contact_link: "get in touch",
    privacy_contact_text_after: ".",
    privacy_update: "Last updated: November 2026",

    contact_title: "Contact",
    contact_intro:
      "Questions, bug reports, feature requests — anything at all, please get in touch.",
    contact_email_heading: "📧 Email",
    contact_bug_heading: "🐛 Bug reports",
    contact_bug_text:
      "If a plan disappears, the map will not show, or anything else looks wrong, send us the details at the address above.",
    contact_feature_heading: "💡 Feature requests",
    contact_feature_text:
      "Want to use it for a particular part of your trip? We would love to hear about it.",

    footer_copyright: "© 2026 Travel Memo. All rights reserved.",
  },
};

// ── Language ─────────────────────────────────────────────────────────────────

/** index.html に書いてある日本語を、キーごとに覚えておく */
function captureJapanese() {
  const ja = translations.ja;
  ja.page_title = document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) ja.meta_description = metaDesc.getAttribute("content");
  document.querySelectorAll("[data-i18n-key]").forEach((el) => {
    const key = el.getAttribute("data-i18n-key");
    if (key === "page_title" || key === "meta_description") return;
    ja[key] = el.textContent.trim().replace(/\s*\n\s*/g, "");
  });
}

function detectLanguage() {
  const params = new URLSearchParams(window.location.search);
  if (params.has("lang")) return params.get("lang");
  const stored = localStorage.getItem("lang");
  if (stored) return stored;
  const browser = navigator.language || navigator.userLanguage || "ja";
  return browser.startsWith("ja") ? "ja" : "en";
}

function applyLanguage(lang) {
  const t = translations[lang] || translations.ja;

  document.title = t.page_title || document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && t.meta_description) metaDesc.setAttribute("content", t.meta_description);

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n-key]").forEach((el) => {
    const key = el.getAttribute("data-i18n-key");
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  localStorage.setItem("lang", lang);
}

// ── Scroll & Header ───────────────────────────────────────────────────────────

function initHeader() {
  const header = document.querySelector(".header");
  if (!header) return;
  let lastScrollY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      header.style.transform = y > lastScrollY && y > 100 ? "translateY(-100%)" : "translateY(0)";
      lastScrollY = y;
    },
    { passive: true },
  );
  header.style.transition = "transform 0.3s ease";
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerHeight = document.querySelector(".header")?.offsetHeight ?? 70;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

// ── Intersection Observer (fade-in) ──────────────────────────────────────────

function initFadeIn() {
  const targets = document.querySelectorAll(
    ".journey-card, .feature-card, .download-info, .download-requirements, .privacy-content, .contact-method",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in-up");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  // 最初から見えている範囲は隠さない（監視が働かない環境で、画面の先頭から真っ白になるのを避ける）
  targets.forEach((el) => {
    if (el.getBoundingClientRect().top <= window.innerHeight) return;
    el.style.opacity = "0";
    observer.observe(el);
  });

  document.addEventListener("animationstart", (e) => {
    if (e.animationName === "fadeInUp") e.target.style.opacity = "";
  });

  // 保険。何らかの理由で監視が働かなくても、必ず見える状態に戻す
  setTimeout(() => {
    targets.forEach((el) => {
      if (el.style.opacity === "0") el.style.opacity = "";
    });
  }, 4000);
}

// ── Ripple on buttons ─────────────────────────────────────────────────────────

function initRipple() {
  document.querySelectorAll(".btn, .app-store-placeholder").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute;width:${size}px;height:${size}px;
        left:${e.clientX - rect.left - size / 2}px;
        top:${e.clientY - rect.top - size / 2}px;
        background:rgba(255,255,255,0.45);border-radius:50%;
        transform:scale(0);animation:ripple 0.5s linear;pointer-events:none;
      `;
      btn.style.position = "relative";
      btn.style.overflow = "hidden";
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  const style = document.createElement("style");
  style.textContent = `@keyframes ripple{to{transform:scale(2.5);opacity:0}}`;
  document.head.appendChild(style);
}

// ── Parallax (hero) ───────────────────────────────────────────────────────────

function initParallax() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  window.addEventListener(
    "scroll",
    () => {
      hero.style.backgroundPositionY = `${window.scrollY * 0.3}px`;
    },
    { passive: true },
  );
}

// ── Init ──────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  captureJapanese();
  applyLanguage(detectLanguage());

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  initHeader();
  initSmoothScroll();
  initFadeIn();
  initRipple();
  initParallax();
});
