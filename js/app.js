/* =========================================================
   FLAMING SWORDS MINISTRY — APP SCRIPT
   1. CONFIG
   2. CONTENT DATA (Podcasts, Hymns, Devotionals, Blog)
   3. HELPERS
   4. LINK BINDINGS (WhatsApp / Telegram)
   5. EMBEDS (YouTube / Mixlr)
   6. RENDER MANDATES
   7. RENDER BLOG
   8. MWS COUNTDOWN
   9. MEDIA TABS & PLAYER (Native MP3 if provided, else Audiomack Embed)
   10. ANIMATIONS & PARALLAX
   11. SCROLL PROGRESS
   12. INTERSECTION OBSERVER (REVEAL)
   13. HASH ROUTER & MOBILE MENU
   14. TESTIMONY TYPEWRITER SHOWCASE
   15. HPC LIVE STATUS (Wed & Thu · 9:00 PM WAT)
   16. DAILY DEVOTIONAL SYSTEM (18th – 31st Dec 2026)
   ========================================================= */

/* =========================================================
   1. CONFIG — EDIT THESE
   ========================================================= */
var CFG = {
  whatsapp: "https://chat.whatsapp.com/D8htzjaiRKaDjYppVSHAJp?mode=wwt",
  telegram: "https://t.me/flammingswordsministry",
  mwsDate: "2027-02-28T15:00:00+01:00",
  youtube: "https://www.youtube.com/embed/RFPAD8iS9l0?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0&loop=1&playlist=RFPAD8iS9l0",
  mixlr: ""
};

/* =========================================================
   2. CONTENT DATA
   ========================================================= */

/* Mandates: [code, title, description, meta, featured?] */
var MAND = [
  [
    "SOSBI",
    "School of the Holy Spirit Bible Institute",
    "Trains children, teenagers, youths, believers, and every thirsty soul or ministry hungry to know God more through His undiluted Word and sound Bible training, with a divine focus on biblical truth as instructed by the Holy Spirit.",
    "Four Saturdays every 3 months · 9–11 AM"
  ],
  [
    "HGH",
    "Holy Ghost Hub",
    "A daily morning gathering to wait and pray in the Holy Spirit, to set up your day and command it before you step out.",
    "Daily · 5:30 AM · 15 minutes"
  ],
  [
    "HPC",
    "Household Prayer Chamber",
    "Our weekly online prayer hub, where households gather to pray together on WhatsApp and Mixlr Live.",
    "Wed &amp; Thu · 9:00 PM"
  ],
  [
    "MWS",
    "Mega Worship Summit",
    "A worship, praise and prayer atmosphere where the people of God gather to meet Him.",
    "Every 3 months",
    1
  ],
  [
    "Reaching the Needy",
    "Reaching Out to the Needy",
    "Showing God’s love to the less privileged through foodstuffs, scholarships and training, meeting both physical and spiritual needs.",
    "Practical love in action"
  ],
  [
    "Revamping Dead Assemblies",
    "Revamping Dead Assemblies",
    "Bringing fresh fire, prayer and purpose back to assemblies that have lost their life.",
    "Restoring the local church"
  ]
];

/* Podcasts: [title, source, duration-seconds, mp3Url (optional), audiomackEmbedUrl]
   TIP: Add a direct MP3 URL in index 3 (mp3Url) to enable instant Next/Back sound + auto-next. */
var POD = [
  [
    "Baba Ga Ju Aye Lo",
    "Flaming Swords · Audiomack",
    252,
    "",
    "https://audiomack.com/embed/flaming-swords/song/baba-ga-ju-aye-lo"
  ],
  [
    "Songs Of Ascension",
    "Flaming Swords · Audiomack",
    252,
    "",
    "https://audiomack.com/embed/flaming-swords/song/songs-of-ascension"
  ],
  [
    "Gratitude Opens Doors",
    "Flaming Swords · Audiomack",
    252,
    "",
    "https://audiomack.com/embed/flaming-swords/song/6b252aeb093ac"
  ],
  [
    "Touch Me One More Time",
    "Flaming Swords · Audiomack",
    252,
    "",
    "https://audiomack.com/embed/flaming-swords/song/touch-me-one-more-time"
  ],
  [
    "We Raise Our Sound",
    "Flaming Swords · Audiomack",
    252,
    "",
    "https://audiomack.com/embed/flaming-swords/song/we-raise-our-sound"
  ],
  [
    "Worship the Lord",
    "Flaming Swords · Audiomack",
    252,
    "",
    "https://audiomack.com/embed/flaming-swords/song/worship-the-lord"
  ],
  [
    "The Power of the Lord",
    "Flaming Swords · Audiomack",
    252,
    "",
    "https://audiomack.com/embed/flaming-swords/song/the-power-of-the-lord"
  ],
  [
    "Goliath: The Must-Defeated Enemy",
    "Evangelist Adebayo Sunday Israel",
    252,
    "",
    "https://audiomack.com/embed/evangelist-adebayo-sunday-israel/song/goliath-the-must-defeated-enemy"
  ],
  [
    "God Prepared Esther (Olorun Mu Ra Esteri Sile)",
    "Evangelist Adebayo Sunday Israel",
    252,
    "",
    "https://audiomack.com/embed/evangelist-adebayo-sunday-israel/song/god-prepared-esther-olorun-mu-ra-esteri-sile"
  ],
  [
    "Encounter, A Need for Revival",
    "Evangelist Adebayo Sunday Israel",
    252,
    "",
    "https://audiomack.com/embed/evangelist-adebayo-sunday-israel/song/encounter-a-need-for-revival"
  ],
  [
    "Vision, A Need for Revival",
    "Evangelist Adebayo Sunday Israel",
    252,
    "",
    "https://audiomack.com/embed/evangelist-adebayo-sunday-israel/song/vision-a-need-for-revival"
  ],
  [
    "Who Is Like You, O Lord (Cover)",
    "Comfort Ioryue · Audiomack",
    252,
    "",
    "https://audiomack.com/embed/comfortioryue1/song/who-is-like-you-o-lord-cover"
  ]
];

/* Daily Devotionals audio list (kept for Download Center only) */
var DEV = [
  ["Day 1 · More Than a Conqueror", "Romans 8:37", 300],
  ["Day 2 · Mind Renewed, Calling Secure", "Daily devotional", 280],
  ["Day 3 · Command Your Day", "Daily devotional", 310]
];

/* Daily Hymnals synced with Dec 18–31, 2026 Daily Devotionals */
var HYMNS = [
  {
    date: "2026-12-18",
    dayLabel: "18th Dec",
    title: "Moment by Moment",
    author: "Daniel W. Whittle",
    hymnalNo: "Hymns 486",
    url: "https://www.hymnal.net/en/hymn/h/486",
    scripture: "Jude 1:21; John 15:9",
    topic: "Returning to Your First Love",
    excerptOnly: false,
    lyrics: [
      "Dying with Jesus, by death reckoned mine; Living with Jesus a new life divine; Looking to Jesus till glory doth shine; Moment by moment, O Lord, I am Thine.",
      "Moment by moment I’m kept in His love; Moment by moment I’ve life from above; Looking to Jesus till glory doth shine; Moment by moment, O Lord, I am Thine."
    ]
  },
  {
    date: "2026-12-19",
    dayLabel: "19th Dec",
    title: "The Love of God",
    author: "Frederick M. Lehman",
    hymnalNo: "Hymns 28",
    url: "https://www.hymnal.net/en/hymn/h/28",
    scripture: "Jeremiah 31:3; Romans 8:38-39",
    topic: "God’s Love Never Fails",
    excerptOnly: false,
    lyrics: [
      "The love of God is greater far than tongue or pen can ever tell; It goes beyond the highest star and reaches to the lowest hell.",
      "O love of God, how rich and pure! How measureless and strong! It shall forevermore endure — the saints’ and angels’ song."
    ]
  },
  {
    date: "2026-12-20",
    dayLabel: "20th Dec",
    title: "Count Your Blessings",
    author: "Johnson Oatman Jr.",
    hymnalNo: "Hymns 707",
    url: "https://www.hymnal.net/en/hymn/h/707",
    scripture: "1 Thessalonians 5:18; Psalm 100:4",
    topic: "Gratitude",
    excerptOnly: false,
    lyrics: [
      "When upon life’s billows you are tempest tossed, when you are discouraged, thinking all is lost, count your many blessings, name them one by one, and it will surprise you what the Lord hath done.",
      "Count your blessings, see what God hath done; count your blessings, name them one by one; count your many blessings, see what God hath done."
    ]
  },
  {
    date: "2026-12-21",
    dayLabel: "21st Dec",
    title: "’Tis So Sweet to Trust in Jesus",
    author: "Louisa M. R. Stead",
    hymnalNo: "Hymns 568",
    url: "https://www.hymnal.net/en/hymn/h/568",
    scripture: "Jeremiah 17:7-8; Romans 15:13",
    topic: "Hope and Trust in God",
    excerptOnly: false,
    lyrics: [
      "’Tis so sweet to trust in Jesus, just to take Him at His word; just to rest upon His promise; just to know, ‘Thus saith the Lord.’",
      "Jesus, Jesus, how I trust Him! How I’ve proved Him o’er and o’er! Jesus, Jesus, precious Jesus! O for grace to trust Him more."
    ]
  },
  {
    date: "2026-12-22",
    dayLabel: "22nd Dec",
    title: "Will Your Anchor Hold",
    author: "Priscilla J. Owens",
    hymnalNo: "Hymns 331",
    url: "https://www.hymnal.net/en/hymn/h/331",
    scripture: "Exodus 14:14; 2 Chronicles 20:17",
    topic: "Let God Fight While You Yield",
    excerptOnly: false,
    lyrics: [
      "Will your anchor hold in the storms of life, when the clouds unfold their wings of strife? When the strong tides lift and the cables strain, will your anchor drift or firm remain?",
      "We have an anchor that keeps the soul, stedfast and sure while the billows roll; fastened to the Rock which cannot move, grounded firm and deep in the Savior’s love."
    ]
  },
  {
    date: "2026-12-23",
    dayLabel: "23rd Dec",
    title: "Trust and Obey",
    author: "John H. Sammis",
    hymnalNo: "Hymns 582",
    url: "https://www.hymnal.net/en/hymn/h/582",
    scripture: "1 Samuel 15:22; Deuteronomy 28:1-2",
    topic: "Obedience to God’s Instruction Pays",
    excerptOnly: false,
    lyrics: [
      "When we walk with the Lord in the light of His Word, what a glory He sheds on our way! While we do His good will, He abides with us still, and with all who will trust and obey.",
      "Trust and obey, for there’s no other way to be happy in Jesus, but to trust and obey."
    ]
  },
  {
    date: "2026-12-24",
    dayLabel: "24th Dec",
    title: "Oh, Blow Upon Us, Lord",
    author: "Living Stream Ministry",
    hymnalNo: "Hymns 256",
    url: "https://www.hymnal.net/en/hymn/h/256",
    scripture: "Leviticus 6:13; 2 Timothy 1:6",
    topic: "Keeping Your Fire Burning",
    excerptOnly: true,
    lyrics: [
      "Oh, blow upon us, Lord, while here we wait on Thee… Oh, blow with love divine and stir up our cold heart; Oh, blow and quicken us and fill with Thy desire; Oh, blow till all of us be wholly set on fire."
    ]
  },
  {
    date: "2026-12-25",
    dayLabel: "25th Dec",
    title: "Spring Up, Well, with Water",
    author: "Living Stream Ministry",
    hymnalNo: "Hymns 250",
    url: "https://www.hymnal.net/en/hymn/h/250",
    scripture: "John 4:14; Jeremiah 2:13",
    topic: "You Need Living Water to Fulfill Destiny",
    excerptOnly: true,
    lyrics: [
      "Spring up, well, with water; dig Thou, Lord, completely; dig away all barriers that Thy stream flow through me. Christ, the Rock, is riven; living water’s flowing…"
    ]
  },
  {
    date: "2026-12-26",
    dayLabel: "26th Dec",
    title: "I’ve Got a River of Life",
    author: "Living Stream Ministry",
    hymnalNo: "New Songs 37",
    url: "https://www.hymnal.net/en/hymn/ns/37",
    scripture: "John 7:38-39; Isaiah 12:3",
    topic: "Living Water Part 1 — The Well Within",
    excerptOnly: true,
    lyrics: [
      "I’ve got a river of life flowing within me; it opens prison doors, sets the captives free…"
    ]
  },
  {
    date: "2026-12-27",
    dayLabel: "27th Dec",
    title: "Spring Up, Well, with Water",
    author: "Living Stream Ministry",
    hymnalNo: "Hymns 250",
    url: "https://www.hymnal.net/en/hymn/h/250",
    scripture: "Ezekiel 47:9; John 7:38",
    topic: "Living Water Part 2 — Rivers of Overflow",
    excerptOnly: true,
    lyrics: [
      "Christ, the Rock, is riven; living water’s flowing; but within my heart now I will dig by praying… dig the dirt entirely, thus release the Spirit, let the stream flow freely."
    ]
  },
  {
    date: "2026-12-28",
    dayLabel: "28th Dec",
    title: "How Firm a Foundation",
    author: "George Keith / John Rippon",
    hymnalNo: "Hymns 339",
    url: "https://www.hymnal.net/en/hymn/h/339",
    scripture: "1 Corinthians 15:58; Hebrews 10:23",
    topic: "How to Remain Steadfast",
    excerptOnly: false,
    lyrics: [
      "How firm a foundation, ye saints of the Lord, is laid for your faith in His excellent Word! What more can He say than to you He hath said, to you who for refuge to Jesus have fled?",
      "I’ll strengthen thee, help thee, and cause thee to stand, upheld by My righteous, omnipotent hand."
    ]
  },
  {
    date: "2026-12-29",
    dayLabel: "29th Dec",
    title: "Channels Only",
    author: "Ada R. Gibbs / Mary E. Maxwell",
    hymnalNo: "Hymns 268",
    url: "https://www.hymnal.net/en/hymn/h/268",
    scripture: "2 Timothy 2:15, 20-21",
    topic: "God Cannot Use a Mediocre — Be Ready",
    excerptOnly: false,
    lyrics: [
      "How I praise Thee, precious Savior, that Thy love laid hold of me; Thou hast saved and cleansed and filled me, that I might Thy channel be.",
      "Channels only, blessed Master, but with all Thy wondrous power flowing through us, Thou canst use us every day and every hour."
    ]
  },
  {
    date: "2026-12-30",
    dayLabel: "30th Dec",
    title: "Take My Life and Let It Be",
    author: "Frances R. Havergal",
    hymnalNo: "Hymns 445",
    url: "https://www.hymnal.net/en/hymn/h/445",
    scripture: "Proverbs 4:7; Colossians 3:23",
    topic: "Apply Wisdom with Intentionality in Serving God",
    excerptOnly: false,
    lyrics: [
      "Take my life and let it be consecrated, Lord, to Thee; take my moments and my days, let them flow in ceaseless praise.",
      "Take my will and make it Thine, it shall be Thy royal throne; take my heart, it is Thine own, it shall be Thy royal throne."
    ]
  },
  {
    date: "2026-12-31",
    dayLabel: "31st Dec",
    title: "Infinite Gratitude",
    author: "Living Stream Ministry",
    hymnalNo: "New Songs 561",
    url: "https://www.hymnal.net/en/hymn/ns/561",
    scripture: "Psalm 65:11; Lamentations 3:22-23",
    topic: "Crossing Over in His Love and Faithfulness",
    excerptOnly: true,
    lyrics: [
      "To my Lord I will sing, for I’ve received endless mercy, love and grace in Jesus my King… There is an infinite gratitude in all my heart for all You’ve giv’n to me."
    ]
  }
];

/* Library / Books (Google Drive)
   You can put EITHER the Google Drive file ID OR the full share link:
   e.g. "1AbCdEfGhIjKlMnOpQrStUvWxYz"
   or "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing"
*/
var BOOKS = [
  {
    title: "Spiritual Growth Foundations",
    category: "Christian Living",
    author: "Flaming Swords Library",
    description: "A practical guide to building a consistent prayer altar, studying the Word, and growing in the Holy Spirit.",
    cover: "assets/images/books/book-1.jpg",
    driveId: "PASTE_GOOGLE_DRIVE_FILE_ID_OR_LINK_HERE"
  },
  {
    title: "Prayer & Intercession Manual",
    category: "Prayer",
    author: "Flaming Swords Library",
    description: "Scriptural prayer points and intercession guidelines for families, ministries, and personal breakthroughs.",
    cover: "assets/images/books/book-2.jpg",
    driveId: "PASTE_GOOGLE_DRIVE_FILE_ID_OR_LINK_HERE"
  },
  {
    title: "Walking in Divine Obedience",
    category: "Discipleship",
    author: "Flaming Swords Library",
    description: "Understanding obedience as the rent we pay for spiritual territory and how to walk in God’s will daily.",
    cover: "assets/images/books/book-3.jpg",
    driveId: "PASTE_GOOGLE_DRIVE_FILE_ID_OR_LINK_HERE"
  }
];

/* Blog posts: [title, category, excerpt] */
var POSTS = [
  [
    "Why We Pray at 5:30 in the Morning",
    "Holy Ghost Hub",
    "Before the world speaks to you, let the Spirit speak. A morning altar changes how you walk through the day."
  ],
  [
    "Fighting From Victory, Not For Victory",
    "Teaching",
    "The battle was won at the cross. See why a believer stands on triumph instead of begging for it."
  ],
  [
    "The Household as a Prayer Chamber",
    "Household Prayer",
    "Every home can become a place where heaven meets earth. Learn how to start tonight."
  ],
  [
    "Love You Can Touch",
    "Reaching the Needy",
    "Faith without works is dead. Stories from our food, scholarship and training outreaches."
  ],
  [
    "Raising the Next Generation",
    "SOSBI",
    "Children and youths are not the church of tomorrow. They are carrying fire today."
  ],
  [
    "When Delay and Distraction Come",
    "Prayer",
    "Bind the spirit of delay and keep your eyes on the assignment God gave you."
  ]
];

/* =========================================================
   3. HELPERS
   ========================================================= */
var $ = function (sel, root) {
  return (root || document).querySelector(sel);
};
var $$ = function (sel, root) {
  return [].slice.call((root || document).querySelectorAll(sel));
};

function toast(message) {
  var t = $("#toast");
  if (!t) return;
  t.textContent = message;
  t.classList.add("on");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(function () {
    t.classList.remove("on");
  }, 2800);
}

function mmss(sec) {
  sec = Math.max(0, Math.floor(sec));
  var m = Math.floor(sec / 60);
  var s = sec % 60;
  return m + ":" + ("0" + s).slice(-2);
}

function ico(name) {
  return '<svg><use href="#' + name + '"/></svg>';
}

function getDriveUrls(input) {
  if (!input || input.indexOf("PASTE_") === 0) {
    return { preview: "", download: "" };
  }

  var id = input;

  /* If user pasted a full Google Drive link, extract the file ID */
  var match = input.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    id = match[1];
  } else {
    var idMatch = input.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idMatch && idMatch[1]) id = idMatch[1];
  }

  return {
    preview: "https://drive.google.com/file/d/" + id + "/preview",
    download: "https://drive.google.com/uc?export=download&id=" + id
  };
}

/* =========================================================
   4. LINK BINDINGS — WHATSAPP / TELEGRAM
   ========================================================= */
$$("[data-wa]").forEach(function (a) {
  a.addEventListener("click", function (e) {
    var href = a.getAttribute("href");
    if (href && href.indexOf("http") === 0) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
      return;
    }

    if (CFG.whatsapp) {
      a.href = CFG.whatsapp;
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    } else {
      e.preventDefault();
      toast("Add your WhatsApp invite link in the config.");
    }
  });
});

$$("[data-tg]").forEach(function (a) {
  a.addEventListener("click", function (e) {
    var href = a.getAttribute("href");
    if (href && href.indexOf("http") === 0) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
      return;
    }

    if (CFG.telegram) {
      a.href = CFG.telegram;
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    } else {
      e.preventDefault();
      toast("Add your Telegram link in the config.");
    }
  });
});

/* =========================================================
   5. EMBEDS — YOUTUBE / MIXLR
   ========================================================= */
function embed(el, src, title) {
  if (!el) return;
  var frame = document.createElement("iframe");
  frame.src = src;
  frame.title = title;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  frame.style.cssText =
    "width:100%;height:100%;border:0;border-radius:20px;display:block";
  el.innerHTML = "";
  el.style.border = "0";
  el.style.padding = "0";
  el.appendChild(frame);
}

if (CFG.youtube && $("#yt")) {
  embed($("#yt"), CFG.youtube, "Flaming Sword Ministry Live Stream");
}

if (CFG.mixlr && $("#mx")) {
  var mxBox = $("#mx");
  mxBox.style.height = "140px";
  embed(mxBox, CFG.mixlr, "Mixlr player");
}

/* =========================================================
   6. RENDER MANDATES
   ========================================================= */
var mgBox = $("#mg");
if (mgBox) {
  mgBox.innerHTML = MAND.map(function (m) {
    return (
      '<article class="card' +
      (m[4] ? " feat" : "") +
      '"><span class="ab">' +
      m[0] +
      "</span><h3>" +
      m[1] +
      "</h3><p>" +
      m[2] +
      '</p><div class="meta">' +
      m[3] +
      "</div></article>"
    );
  }).join("");
}

/* =========================================================
   7. RENDER BLOG
   ========================================================= */
var bgBox = $("#bg");
if (bgBox) {
  bgBox.innerHTML = POSTS.map(function (p) {
    return (
      '<article class="card post"><div class="img"><svg style="color:#E6C976"><use href="#flame"/></svg></div>' +
      '<div class="bd"><small>' +
      p[1] +
      "</small><h3>" +
      p[0] +
      "</h3><p>" +
      p[2] +
      '</p><a href="#blog" data-soon>Read article</a></div></article>'
    );
  }).join("");

  $$("[data-soon]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      toast("Article pages will open here once published.");
    });
  });
}

/* =========================================================
   8. MWS COUNTDOWN
   ========================================================= */
function updateCountdown() {
  var el = $("#cd");
  if (!el) return;

  if (!CFG.mwsDate) {
    el.innerHTML =
      '<div class="tbd">Next date announced in our WhatsApp community.</div>';
    return;
  }

  var diff = new Date(CFG.mwsDate) - new Date();
  if (diff < 0) {
    el.innerHTML = '<div class="tbd">The summit is here. Join us live.</div>';
    return;
  }

  var total = diff / 1000;
  var parts = [
    [Math.floor(total / 86400), "Days"],
    [Math.floor((total % 86400) / 3600), "Hours"],
    [Math.floor((total % 3600) / 60), "Min"],
    [Math.floor(total % 60), "Sec"]
  ];

  el.innerHTML =
    '<div class="cd">' +
    parts
      .map(function (x) {
        return "<div><b>" + x[0] + "</b><span>" + x[1] + "</span></div>";
      })
      .join("") +
    "</div>";
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* =========================================================
   9. MEDIA TABS & PLAYER (Hybrid: Native MP3 + Audiomack)
   ========================================================= */
var TABS = [
    ["pod", "Podcasts"],
    ["hym", "Daily Hymnals"],
    ["lib", "Library"]
  ],
  cur = null,
  tab = "pod",
  playing = false;

function getTabData(key) {
  return { pod: POD, dev: DEV, hym: HYMNS, lib: BOOKS }[key];
}

function drawTabs() {
  var tabsBox = $("#tabs");
  if (!tabsBox) return;

  tabsBox.innerHTML = TABS.map(function (t) {
    return (
      '<button role="tab" data-k="' +
      t[0] +
      '" aria-selected="' +
      (t[0] === tab) +
      '">' +
      t[1] +
      "</button>"
    );
  }).join("");

  $$("#tabs button").forEach(function (b) {
    b.onclick = function () {
      tab = b.dataset.k;
      drawTabs();
      drawPanel(true);
    };
  });
}

function buildAudiomackIframe(item) {
  if (!item || !item[4]) return "";
  return (
    '<iframe src="' +
    item[4] +
    '" scrolling="no" width="100%" height="252" frameborder="0" title="' +
    item[0] +
    '" allow="autoplay; encrypted-media"></iframe>'
  );
}

function drawPanel(fresh) {
  var panel = $("#panel");
  if (!panel) return;

  panel.className = fresh ? "fresh" : "";
  var html = "";

  /* ===== PODCASTS TAB ===== */
  if (tab === "pod") {
    var activeIdx =
      cur && cur.k === "pod" && typeof cur.i === "number" ? cur.i : 0;
    if (activeIdx < 0 || activeIdx >= POD.length) activeIdx = 0;
    var activePod = POD[activeIdx] || POD[0];
    var hasMp3 = activePod && activePod[3];

    html +=
      '<div class="am-featured">' +
      '<div class="am-header"><span class="kicker">NOW PLAYING · ' +
      (hasMp3 ? "AUDIO" : "AUDIOMACK") +
      " · " +
      activePod[0].toUpperCase() +
      "</span></div>";

    if (hasMp3) {
      html +=
        '<div class="native-audio-box">' +
        '<audio id="nativePodAudio" src="' + activePod[3] + '" preload="metadata" controls></audio>' +
        "</div>";
    } else {
      html +=
        '<div id="amEmbedBox" class="am-embed-box">' +
        buildAudiomackIframe(activePod) +
        "</div>" +
        '<p class="am-hint">🔊 Tap the ▶ play button inside the Audiomack player above to start sound.</p>';
    }

    html +=
      '<div class="am-controls">' +
      '<button type="button" class="am-nav-btn" data-prev>← Back</button>' +
      '<span class="am-count">' + (activeIdx + 1) + " / " + POD.length + "</span>" +
      '<button type="button" class="am-nav-btn" data-next>Next →</button>' +
      "</div>" +
      "</div>";

    /* Podcast list */
    html +=
      '<div class="list">' +
      POD.map(function (t, i) {
        var on = cur && cur.k === "pod" && cur.i === i;
        return (
          '<div class="row' +
          (on ? " cur" : "") +
          '"><button class="ic" data-i="' +
          i +
          '" aria-label="Play ' +
          t[0] +
          '">' +
          ico(on && playing ? "pause" : "play") +
          '</button><div class="t"><b>' +
          t[0] +
          "</b><small>" +
          t[1] +
          " · " +
          (t[3] ? mmss(t[2]) : "Audiomack") +
          "</small></div></div>"
        );
      }).join("") +
      "</div>";

    panel.innerHTML = html;

    /* Native audio autoplay / auto-next when MP3 is provided */
    var nativeAudio = document.getElementById("nativePodAudio");
    if (nativeAudio && playing) {
      nativeAudio.play().catch(function () {});
      nativeAudio.onended = function () {
        var nextIdx = (activeIdx + 1) % POD.length;
        cur = { k: "pod", i: nextIdx, t: POD[nextIdx] };
        playing = true;
        drawPanel(true);
      };
    }

    $$("#panel .ic").forEach(function (b) {
      b.onclick = function () {
        selectItem("pod", +b.dataset.i);
      };
    });

    $$("#panel [data-prev], #panel [data-next]").forEach(function (btn) {
      btn.onclick = function () {
        var isNext = btn.hasAttribute("data-next");
        var idx = cur && cur.k === "pod" && typeof cur.i === "number" ? cur.i : 0;
        var target = isNext
          ? (idx + 1) % POD.length
          : (idx - 1 + POD.length) % POD.length;

        cur = { k: "pod", i: target, t: POD[target] };
        playing = true;

        drawPanel(true);

        if (POD[target][3]) {
          toast("Now playing: " + POD[target][0]);
        } else {
          toast("Loaded: " + POD[target][0] + " — tap ▶ inside Audiomack player for sound");
        }
      };
    });

    return;
  }

     /* ===== LIBRARY TAB (GOOGLE DRIVE BOOKS) ===== */
  if (tab === "lib") {
    if (!BOOKS || !BOOKS.length) {
      panel.innerHTML =
        '<div class="txt"><h3>Library</h3><p>No books have been added yet. Check back soon.</p></div>';
      return;
    }

    html +=
      '<div class="library-sec" style="margin-top:0;padding-top:0;border-top:0">' +
      '<div class="books-grid">' +
      BOOKS.map(function (b) {
        var urls = getDriveUrls(b.driveId);
        var coverStyle = b.cover
          ? "background-image:url('" + b.cover + "')"
          : "";

        return (
          '<article class="book-card">' +
          '<div class="book-cover" style="' + coverStyle + '"></div>' +
          '<div class="book-body">' +
          "<small>" + (b.category || "Library") + "</small>" +
          "<h4>" + b.title + "</h4>" +
          "<p>" + (b.description || "") + "</p>" +
          '<div class="book-actions">' +
          (urls.preview
            ? '<a class="btn sm" href="' + urls.preview + '" target="_blank" rel="noopener">Read Online</a>'
            : "") +
          (urls.download
            ? '<a class="btn sm ghost-dark" href="' + urls.download + '" target="_blank" rel="noopener">Download</a>'
            : "") +
          "</div>" +
          "</div>" +
          "</article>"
        );
      }).join("") +
      "</div>" +
      "</div>";

    panel.innerHTML = html;
    return;
  }

  /* ===== DAILY HYMNALS TAB ===== */
  if (tab === "hym") {
    var activeHymn =
      cur && cur.k === "hym" && cur.t
        ? cur.t
        : HYMNS[0];

    var lyricsHtml = activeHymn.lyrics
      .map(function (line) {
        return "<p>" + line + "</p>";
      })
      .join("");

    html +=
      '<div class="hymn-reader">' +
      '<div class="hymn-meta">' +
      '<span class="dev-date-badge">' + activeHymn.dayLabel + ' · ' + activeHymn.scripture + '</span>' +
      '<span class="dev-brand-tag">' + activeHymn.hymnalNo + '</span>' +
      "</div>" +
      '<h3 class="dev-title">' + activeHymn.title + "</h3>" +
      '<p class="dev-topic">Synchronized with: ' + activeHymn.topic + "</p>" +
      '<div class="hymn-lyrics">' + lyricsHtml + "</div>" +
      (activeHymn.excerptOnly
        ? '<p class="hymn-copyright">Excerpt only — full hymn available on Hymnal.net.</p>'
        : "") +
      '<div style="margin-top:18px">' +
      '<a class="btn sm" href="' + activeHymn.url + '" target="_blank" rel="noopener">Open Full Hymn on Hymnal.net →</a>' +
      "</div>" +
      "</div>";

    html +=
      '<div class="list hymn-list">' +
      HYMNS.map(function (h, i) {
        var on = cur && cur.k === "hym" && cur.i === i;
        return (
          '<div class="row' + (on ? " cur" : "") + '">' +
          '<button class="ic" data-hymn="' + i + '" aria-label="Open ' + h.title + '">' +
          ico("play") +
          "</button>" +
          '<div class="t"><b>' + h.title + "</b>" +
          "<small>" + h.dayLabel + " · " + h.hymnalNo + " · " + h.topic + "</small></div>" +
          "</div>"
        );
      }).join("") +
      "</div>";

    panel.innerHTML = html;

    $$("#panel [data-hymn]").forEach(function (b) {
      b.onclick = function () {
        var idx = +b.dataset.hymn;
        cur = { k: "hym", i: idx, t: HYMNS[idx] };
        drawPanel(true);
      };
    });

    return;
  }
}

function selectItem(key, index) {
  cur = { k: key, i: index, t: getTabData(key)[index] };
  playing = true;
  drawPanel(true);
}

/* Download list */
var dlBox = $("#dl");
if (dlBox) {
  var hymnDownloadRows = HYMNS.map(function (h) {
    return [h.title, h.hymnalNo + " · " + h.dayLabel];
  });

  dlBox.innerHTML = POD.concat(DEV, hymnDownloadRows)
    .map(function (t) {
      return (
        '<div class="row"><div class="t"><b>' +
        t[0] +
        "</b><small>MP3 · " +
        t[1] +
        '</small></div><button class="ic" data-dl aria-label="Download ' +
        t[0] +
        '">' +
        ico("dn") +
        "</button></div>"
      );
    })
    .join("");

  $$("[data-dl]").forEach(function (b) {
    b.onclick = function () {
      toast("Link this button to your MP3 file to enable the download.");
    };
  });
}

drawTabs();
drawPanel();

/* =========================================================
   10. ANIMATIONS & PARALLAX
   ========================================================= */
var REDUCED_MOTION = matchMedia("(prefers-reduced-motion:reduce)").matches;

function splitWords(el) {
  var text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.innerHTML = text
    .split(/\s+/)
    .map(function (word, i) {
      return (
        '<span class="w" aria-hidden="true"><span style="--i:' +
        i +
        '">' +
        word +
        "</span></span> "
      );
    })
    .join("");
}

$$("h1, h2, .quote p").forEach(splitWords);

$$(
  ".card, .svc-item, #dl .row, .rhy>div, .ev, .mx, .frame, .tabs, .dl h3, .dl>p, .lead, .ctas, .sub, .side>*, .tag"
).forEach(function (e, i) {
  e.classList.add("rv");
  e.style.setProperty("--d", (i % 3) * 0.12 + "s");
});

var subEl = $(".sub");
if (subEl) subEl.style.setProperty("--d", ".55s");

var ctasEl = $(".ctas");
if (ctasEl) ctasEl.style.setProperty("--d", ".75s");

/* Marquee ribbon */
var ribbonNames = [
  "SOSBI",
  "HGH",
  "HPC",
  "MWS",
  "Reaching the Needy",
  "Revamping Dead Assemblies"
];
var ribbonContent =
  "<div>" +
  ribbonNames
    .map(function (n) {
      return "<span>" + n + '</span><svg><use href="#flame"/></svg>';
    })
    .join("") +
  "</div>";

var ribBox = $("#rib");
if (ribBox) {
  ribBox.innerHTML = '<div class="trk">' + ribbonContent + ribbonContent + "</div>";
}

/* Floating embers */
var embersBox = $("#em");
if (embersBox) {
  for (var k = 0; k < 18; k++) {
    var ember = document.createElement("i");
    ember.className = "em";
    ember.style.cssText =
      "--x:" +
      Math.random() * 100 +
      "%;--dx:" +
      (Math.random() * 120 - 60) +
      "px;--t:" +
      (5 + Math.random() * 6) +
      "s;--dl:" +
      -Math.random() * 8 +
      "s;width:" +
      (3 + Math.random() * 5) +
      "px;height:" +
      (3 + Math.random() * 5) +
      "px";
    embersBox.appendChild(ember);
  }
}

/* Parallax */
var PARALLAX_ITEMS = $$("[data-speed]");
var ticking = false;

function runParallax() {
  if (REDUCED_MOTION) return;
  var vh = innerHeight;
  PARALLAX_ITEMS.forEach(function (e) {
    var parent = e.parentElement;
    if (!parent) return;
    var r = parent.getBoundingClientRect();
    if (!r.height || r.bottom < 0 || r.top > vh) return;
    e.style.transform =
      "translate3d(0," +
      (r.top + r.height / 2 - vh / 2) * -e.dataset.speed +
      "px,0)";
  });
}

/* =========================================================
   11. SCROLL PROGRESS & PARALLAX LOOP
   ========================================================= */
function onScroll() {
  var maxScroll = document.documentElement.scrollHeight - innerHeight;
  var prog = $("#prog");
  if (prog) {
    prog.style.width = (maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0) + "%";
  }

  if (!ticking) {
    ticking = true;
    requestAnimationFrame(function () {
      runParallax();
      ticking = false;
    });
  }
}

addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);

/* =========================================================
   12. INTERSECTION OBSERVER — REVEAL
   ========================================================= */
var observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
);

function replayView(viewId) {
  $$(
    "#v-" +
      viewId +
      " .rv, #v-" +
      viewId +
      " h1, #v-" +
      viewId +
      " h2, #v-" +
      viewId +
      " .quote p, #v-" +
      viewId +
      " .rv-img"
  ).forEach(function (el) {
    el.classList.remove("in");
    observer.unobserve(el);
    observer.observe(el);
  });

  if (viewId === "mandates" || viewId === "blog") {
    $$("#v-" + viewId + " .card").forEach(function (el) {
      el.classList.add("in");
    });
  }
  onScroll();
}

setTimeout(function () {
  $$(".rv, .rv-img, h1, h2, .quote p").forEach(function (el) {
    el.classList.add("in");
  });
}, 1200);

/* =========================================================
   13. HASH ROUTER & MOBILE MENU
   ========================================================= */
var firstRoute = true;

function route() {
  var view = (location.hash || "#home").slice(1);
  if (!$("#v-" + view)) view = "home";

  if (firstRoute || REDUCED_MOTION) {
    swapView(view);
    firstRoute = false;
  } else {
    var curtain = $("#cur");
    if (curtain) {
      curtain.classList.remove("go");
      void curtain.offsetWidth;
      curtain.classList.add("go");
      setTimeout(function () {
        swapView(view);
      }, 420);
    } else {
      swapView(view);
    }
  }
}

function swapView(view) {
  $$(".view").forEach(function (sec) {
    sec.classList.toggle("on", sec.id === "v-" + view);
  });

  $$(".links a").forEach(function (a) {
    a.classList.toggle("on", a.dataset.v === view);
  });

  var links = $("#links");
  if (links) links.classList.remove("open");

  var tog = $("#tog");
  if (tog) tog.setAttribute("aria-expanded", "false");

  window.scrollTo(0, 0);
  replayView(view);
}

window.addEventListener("hashchange", route);
route();

var togBtn = $("#tog");
if (togBtn) {
  togBtn.onclick = function () {
    var links = $("#links");
    if (!links) return;
    var isOpen = links.classList.toggle("open");
    this.setAttribute("aria-expanded", isOpen);
  };
}

/* =========================================================
   14. TESTIMONY TYPEWRITER SHOWCASE (MANDATES PAGE)
   ========================================================= */
(function () {
  var el = document.getElementById("testimonyType");
  if (!el) return;

  var TESTIMONIES = [
    "At MWS, God changed a positive HIV test to negative in the life of a sister—one of our guest ministers—after she praised God wholeheartedly as though she had no issue.",
    "At MWS, God healed a lady from a monthly flow that refused to stop for months, after she praised God deeply and danced like David.",
    "At MWS 8.0, a seven-year-old child was imparted by the Holy Spirit and continued in the heavenly atmosphere of worship at home, leaving his parents amazed.",
    "At Flaming Swords, many Muslim families have been visited by the Lord and converted to Christ after witnessing His mighty, notable signs and wonders.",
    "At MWS 9.0, a brother arrived financially empty, yet before the meeting ended, he received an unexpected miracle alert by divine favour."
  ];

  var tIndex = 0;
  var cIndex = 0;
  var deleting = false;
  var timer = null;

  function tick() {
    var current = TESTIMONIES[tIndex];

    if (!deleting) {
      el.textContent = current.slice(0, cIndex + 1);
      cIndex++;

      if (cIndex === current.length) {
        deleting = true;
        timer = setTimeout(tick, 2400);
        return;
      }
      timer = setTimeout(tick, 36);
    } else {
      el.textContent = current.slice(0, cIndex - 1);
      cIndex--;

      if (cIndex === 0) {
        deleting = false;
        tIndex = (tIndex + 1) % TESTIMONIES.length;
        timer = setTimeout(tick, 450);
        return;
      }
      timer = setTimeout(tick, 16);
    }
  }

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = TESTIMONIES[0];
    var caret = document.querySelector(".type-caret");
    if (caret) caret.style.display = "none";
    return;
  }

  timer = setTimeout(tick, 600);
})();

/* =========================================================
   15. HPC LIVE STATUS (Wed & Thu · 9:00 PM WAT)
   ========================================================= */
(function () {
  var statusEl = document.getElementById("hpcLiveStatus");
  if (!statusEl) return;

  var LIVE_URL = "https://call.whatsapp.com/voice/f2klkq0dA4T5SN7NbLK5DO";

  document.querySelectorAll('a[href*="call.whatsapp.com/voice/f2klkq0dA4T5SN7NbLK5DO"]').forEach(function (a) {
    a.href = LIVE_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });

  var now = new Date();
  var utc = now.getTime() + now.getTimezoneOffset() * 60000;
  var wat = new Date(utc + 3600000);

  var day = wat.getDay();
  var hour = wat.getHours();

  var isWedOrThu = day === 3 || day === 4;
  var isLiveWindow = isWedOrThu && hour >= 20;

  if (isLiveWindow) {
    statusEl.textContent = "LIVE NOW · Wed & Thu 9:00 PM (WAT)";
  } else {
    statusEl.textContent = "Every Wed & Thu · 9:00 PM (WAT)";
  }
})();

/* =========================================================
   16. DAILY DEVOTIONAL SYSTEM (18th – 31st Dec 2026)
   ========================================================= */
(function () {
  var daysBox = document.getElementById("devDays");
  var reader = document.getElementById("devReader");
  if (!daysBox || !reader) return;

  var DEVOTIONALS = [
    {
      date: "2026-12-18",
      dayLabel: "18th Dec",
      dateFull: "Friday, 18th December 2026",
      title: "Daily Dose: Returning to Your First Love",
      topic: "Return Back To Your First Love",
      scriptures: [
        {
          ref: "Jude 1:21 (KJV)",
          text: "Keep yourselves in the love of God, looking for the mercy of our Lord Jesus Christ unto eternal life."
        },
        {
          ref: "John 15:9 (KJV)",
          text: "As the Father hath loved me, so have I loved you: continue ye in my love."
        }
      ],
      quote: "Everything existing in this world exists by a spiritual influence. On the Altar of Obedience, we transact with God; but you must choose the right influence by yielding to Him as your only hope and guide.",
      story: [
        "Imagine a seasoned pilot entrusted with a magnificent, high-altitude aircraft. The manual is clear: to maintain this particular flight, a specific, unyielding energy is required. The pilot is warned that if the energy drops, the plane will not gently glide; it will violently crash.",
        "Yet, mid-flight, the pilot gets distracted by the world below. He becomes overly familiar with the controls and disobeys the control tower, assuming that because he has flown for years, his experience will excuse his negligence.",
        "Suddenly, the engines sputter. The tragedy is not just the crash; it is the heartbreaking reality that the pilot chose the drop."
      ],
      body: [
        "Beloved, does this not mirror the reality of our spiritual lives? You have a certain energy required to keep you on a particular flight in life. When it drops, you will crash.",
        "Everything existing in this world exists by a spiritual influence. The critical question you must ask yourself today is: Which influence am I yielding to? Have you subtly left your first love?",
        "Life does not exist in emptiness. Whatever situation you find yourself in right now is a direct result of what you have agreed to and accepted. Life is a choice; you choose how you want life to be for you. It is your heart and your decisions that decide your destiny.",
        "To return to your first love, you must choose the right influence by yielding to God and His bidding. When you do this, you step onto the Altar of Obedience, where we transact with God. This is a season of restoration — A CALL FOR RESTORATION!",
        "If you want God to make things easy for you, you must put Him first and put His will and kingdom first (Matthew 6:33: “But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.”). Those who put God’s Kingdom first will have everything greater added to their lives.",
        "However, be warned: when you become overly familiar with Grace and choose to disobey God, that Grace will be exhausted. If you are obedient to God, He gives you power per time. But God will not deliver anything to any man without you doing something. He is calling you back.",
        "Remember therefore from whence thou art fallen, and repent, and do the first works (Revelation 2:5). Stop living on the empty assumption that just because you are reading this, things will change. Written or reading words do not change lives.",
        "What will you do with this Word? Only the Word you receive and act upon will transform your life. Will you return to your first love today?"
      ],
      action: "Beloved, let us pray:",
      prayer: "Heavenly Father, we humbly return to our First Love. Forgive us for the times we yielded to the wrong spiritual influences and became overly familiar with Your Grace while disobeying Your voice. Today, we choose to put You and Your Kingdom first. We lay our life upon the Altar of Obedience; transact with us as we obey Your bidding, restore and revive our Altar of Love, Faith and Obedience, and give us the power to remain in Your love, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-19",
      dayLabel: "19th Dec",
      dateFull: "Saturday, 19th December 2026",
      title: "Daily Dose: The Unchanging Love of God",
      topic: "God’s Love Never Fails",
      scriptures: [
        {
          ref: "Jeremiah 31:3 (KJV)",
          text: "The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love: therefore with lovingkindness have I drawn thee."
        },
        {
          ref: "Romans 8:38-39 (KJV)",
          text: "For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord."
        }
      ],
      quote: "God’s love is not earned by performance; it is received by revelation and kept by abiding.",
      story: [
        "A father watches his child stumble, fall, and dirty their clothes in the mud. The child fears rejection, but the father lifts the child, cleanses the wounds, and restores them to the table. That is a glimpse of Calvary’s love."
      ],
      body: [
        "Many believers serve God out of fear or pressure, believing they must constantly perform to keep His affection. But the Word declares that God’s love toward you is everlasting.",
        "Even when you fall short, His arms remain open for restoration when you repent. What separates men from God is not the absence of His love, but unbelief and stubbornness in sin.",
        "Rest today in the assurance that you are loved by the Father. Because He loves you, He disciplines you, guides you, and preserves you until the end.",
        "Let the revelation of His love drive out fear and empower you to love Him back in obedience and devotion."
      ],
      action: "Confess this today:",
      prayer: "Father, thank You for loving me with an everlasting love. I refuse to live in fear or condemnation. I abide in Your love and walk in the assurance that nothing can separate me from You in Christ Jesus. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-20",
      dayLabel: "20th Dec",
      dateFull: "Sunday, 20th December 2026",
      title: "Daily Dose: The Power of a Grateful Heart",
      topic: "Gratitude",
      scriptures: [
        {
          ref: "1 Thessalonians 5:18 (KJV)",
          text: "In every thing give thanks: for this is the will of God in Christ Jesus concerning you."
        },
        {
          ref: "Psalm 100:4 (KJV)",
          text: "Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name."
        }
      ],
      quote: "Gratitude is the key that unlocks the gate of God’s presence and the multiplier of little into much.",
      story: [
        "When a heart focuses on what is missing, it becomes blind to the miracles already present. Gratitude cleanses the eyes of the soul to see God’s hand in every season."
      ],
      body: [
        "Thanksgiving is not merely a response to good things; it is a command and a weapon. In every situation—whether pleasant or painful—God asks us to give thanks because He is working all things together for our good.",
        "A grateful heart cannot be bound by bitterness or murmuring. As you thank God today for His mercy, protection, salvation, and provision, the atmosphere around your life shifts.",
        "Do not wait until everything is perfect before you thank Him. Enter His gates today with thanksgiving and watch His peace guard your heart and mind."
      ],
      action: "Take a moment now to list five things you thank God for today.",
      prayer: "Heavenly Father, I thank You for life, redemption, grace, and daily provision. Forgive me for murmuring and complaining. I choose to have a grateful heart in all circumstances, knowing that Your will is perfected in me through Christ Jesus. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-21",
      dayLabel: "21st Dec",
      dateFull: "Monday, 21st December 2026",
      title: "Daily Dose: Anchored in Hope and Trust",
      topic: "Hope and Trust in God",
      scriptures: [
        {
          ref: "Jeremiah 17:7-8 (KJV)",
          text: "Blessed is the man that trusteth in the LORD, and whose hope the LORD is. For he shall be as a tree planted by the waters, and that spreadeth out her roots by the river, and shall not see when heat cometh, but her leaf shall be green; and shall not be careful in the year of drought, neither shall cease from yielding fruit."
        },
        {
          ref: "Romans 15:13 (KJV)",
          text: "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost."
        }
      ],
      quote: "Trust is not a passive wish; it is resting your entire weight on the character of God.",
      story: [
        "Trees planted by rivers survive drought not because they have no sun, but because their roots have found a deeper water supply. Trusting God roots your life in the One who never runs dry."
      ],
      body: [
        "When circumstances look uncertain, human hope wavers. But hope in God is an anchor for the soul, both sure and stedfast.",
        "Trusting God means refusing to lean on your own understanding and acknowledging Him in all your ways so He can direct your paths (Proverbs 3:5-6).",
        "Even when answers tarry, hope in God keeps your heart alive. He is faithful who promised; He will not disappoint those who put their hope in Him."
      ],
      action: "Release your anxiety to God right now and choose to trust His timing.",
      prayer: "Father, You are the God of hope. I anchor my soul in You today. I refuse to be shaken by fear or uncertainty. Fill me with all joy and peace in believing, and keep me fruitful even in dry seasons, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-22",
      dayLabel: "22nd Dec",
      dateFull: "Tuesday, 22nd December 2026",
      title: "Daily Dose: Let God Fight While You Yield",
      topic: "Leaving God to Fight While You Yield to Him",
      scriptures: [
        {
          ref: "Exodus 14:14 (KJV)",
          text: "The LORD shall fight for you, and ye shall hold your peace."
        },
        {
          ref: "2 Chronicles 20:17 (KJV)",
          text: "Ye shall not need to fight in this battle: set yourselves, stand ye still, and see the salvation of the LORD with you, O Judah and Jerusalem: fear not, nor be dismayed; to morrow go out against them: for the LORD will be with you."
        }
      ],
      quote: "Not every battle is yours to fight by fleshly anger; some battles are won by yielding to God’s strategy.",
      story: [
        "Jehoshaphat faced a vast army, yet God commanded him to appoint singers to praise ahead of the warriors. As they worshipped, God set ambushments against the enemy, and victory came without human swordplay."
      ],
      body: [
        "In spiritual warfare, many burn out because they fight with human strength, revenge, and anxiety. God says, “Be still, and know that I am God.”",
        "Yielding to God does not mean laziness; it means obeying His instruction completely and letting Him handle what only He can handle.",
        "When you surrender your reputation, your battles, and your vengeance to God, He goes ahead of you to make crooked places straight."
      ],
      action: "Stop wrestling in your mind today; speak peace over the situation and let God arise.",
      prayer: "Lord of Hosts, I surrender every battle I have been fighting in my own strength. I hold my peace and obey Your leading. Fight for me and establish my victory, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-23",
      dayLabel: "23rd Dec",
      dateFull: "Wednesday, 23rd December 2026",
      title: "Daily Dose: Obedience Always Pays",
      topic: "Obedience to God’s Instruction Pays",
      scriptures: [
        {
          ref: "1 Samuel 15:22 (KJV)",
          text: "And Samuel said, Hath the LORD as great delight in burnt offerings and sacrifices, as in obeying the voice of the LORD? Behold, to obey is better than sacrifice, and to hearken than the fat of rams."
        },
        {
          ref: "Deuteronomy 28:1-2 (KJV)",
          text: "And it shall come to pass, if thou shalt hearken diligently unto the voice of the LORD thy God, to observe and to do all his commandments which I command thee this day, that the LORD thy God will set thee on high above all nations of the earth: And all these blessings shall come on thee, and overtake thee, if thou shalt hearken unto the voice of the LORD thy God."
        }
      ],
      quote: "Obedience may look costly in the moment, but it always pays in the long run.",
      story: [
        "Peter laboured all night and caught nothing, yet at the word of Jesus he cast the net again. His obedience turned an empty boat into an overflowing harvest."
      ],
      body: [
        "Partial obedience is still disobedience. God is not primarily after religious activities; He desires a heart that hears and obeys His voice.",
        "Many blessings are not withheld by God; they are blocked by our refusal to follow His instructions, even small ones.",
        "When you obey God promptly and completely, He opens doors no man can shut and commands blessings to overtake you."
      ],
      action: "Identify one instruction God has given you that you have delayed; obey it today.",
      prayer: "Father, forgive me for delaying and rationalizing Your instructions. Give me a willing and obedient heart. I choose to obey You promptly, knowing that obedience pays and Your blessings will overtake me. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-24",
      dayLabel: "24th Dec",
      dateFull: "Thursday, 24th December 2026",
      title: "Daily Dose: Keep Your Fire Burning",
      topic: "Keeping Your Fire Burning",
      scriptures: [
        {
          ref: "Leviticus 6:13 (KJV)",
          text: "The fire shall ever be burning upon the altar; it shall never go out."
        },
        {
          ref: "2 Timothy 1:6 (KJV)",
          text: "Wherefore I put thee in remembrance that thou stir up the gift of God, which is in thee by the putting on of my hands."
        }
      ],
      quote: "An altar that is neglected grows cold; a fire that is not stirred will eventually die out.",
      story: [
        "In the old temple, the priests had to tend the fire day and night—removing ashes, adding wood, and watching the flame. The fire did not stay ablaze by accident; it was kept by diligence."
      ],
      body: [
        "Spiritual fire is sustained through the secret place—prayer, the Word, fasting, worship, and obedience. If you neglect these, your passion for God can quietly cool.",
        "Many are busy for God externally while their personal altar is empty internally. God is looking for vessels whose hearts are still burning for Him.",
        "Stir up the gift of God within you today. Fan the flame through prayer, devotion, and fellowship with the Holy Spirit."
      ],
      action: "Return to your secret place today—set aside time for prayer and worship.",
      prayer: "Holy Spirit, rekindle the fire on my altar. Remove every coldness, distraction, and apathy. I stir up Your gift within me and refuse to let my fire go out, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-25",
      dayLabel: "25th Dec",
      dateFull: "Friday, 25th December 2026",
      title: "Daily Dose: You Need Living Water to Fulfill Destiny",
      topic: "You Need Living Water to Fulfill Destiny",
      scriptures: [
        {
          ref: "John 4:14 (KJV)",
          text: "But whosoever drinketh of the water that I shall give him shall never thirst; but the water that I shall give him shall be in him a well of water springing up into everlasting life."
        },
        {
          ref: "Jeremiah 2:13 (KJV)",
          text: "For my people have committed two evils; they have forsaken me the fountain of living waters, and hewed them out cisterns, broken cisterns, that can hold no water."
        }
      ],
      quote: "You cannot fulfill a divine destiny on dry ground; you must drink from the Fountain of Living Water.",
      story: [
        "A traveller carrying a heavy assignment across a desert will faint unless he keeps drinking fresh water. Earthly cisterns dry up; only the Fountain of Living Water never fails."
      ],
      body: [
        "Jesus is the Living Water. Without an ongoing drink of His Spirit and Word, you will run empty in life and ministry.",
        "Do not forsake the Fountain for broken cisterns of the world—human approval, money, or temporary pleasures cannot sustain destiny.",
        "Today, come to Jesus with thirst. Let His Spirit fill you so you can overflow to others and fulfill the purpose of God for your generation."
      ],
      action: "Come to Jesus afresh today and ask the Holy Spirit to fill you.",
      prayer: "Lord Jesus, You are the Fountain of Living Waters. I turn away from broken cisterns and drink from You today. Fill me with Your Spirit so I can fulfill my divine destiny and never thirst again. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-26",
      dayLabel: "26th Dec",
      dateFull: "Saturday, 26th December 2026",
      title: "Daily Dose: Living Water (Part 1) — The Well Within",
      topic: "Living Water Part 1",
      scriptures: [
        {
          ref: "John 7:38-39 (KJV)",
          text: "He that believeth on me, as the scripture hath said, out of his belly shall flow rivers of living water. (But this spake he of the Spirit, which they that believe on him should receive: for the Holy Ghost was not yet given; because that Jesus was not yet glorified.)"
        },
        {
          ref: "Isaiah 12:3 (KJV)",
          text: "Therefore with joy shall ye draw water out of the wells of salvation."
        }
      ],
      quote: "The Holy Spirit is not only with you; He is to be a well of living water within you.",
      story: [
        "The woman at the well drew water every day, yet remained thirsty. Jesus showed her that the real need is not an external well, but an internal spring."
      ],
      body: [
        "Living Water Part 1 is about recognizing the Holy Spirit as the eternal spring placed within every believer.",
        "With joy, you can draw water from the wells of salvation. Praise, thanksgiving, and faith open the deep springs of the Spirit within your heart.",
        "Stop looking only outside for help; the Spirit of God resides inside you. Stir up His presence within and watch rivers of life flow out."
      ],
      action: "Spend time in joyful worship today and draw from the well of salvation within.",
      prayer: "Father, thank You for giving me the Holy Spirit. I draw with joy from the wells of salvation. Let the rivers of living water flow from my innermost being, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-27",
      dayLabel: "27th Dec",
      dateFull: "Sunday, 27th December 2026",
      title: "Daily Dose: Living Water (Part 2) — Rivers of Overflow",
      topic: "Living Water Part 2",
      scriptures: [
        {
          ref: "Ezekiel 47:9 (KJV)",
          text: "And it shall come to pass, that every thing that liveth, which moveth, whithersoever the rivers shall come, shall live: and there shall be a very great multitude of fish, because these waters shall come thither: for they shall be healed; and every thing shall live whither the river cometh."
        },
        {
          ref: "John 7:38 (KJV)",
          text: "He that believeth on me, as the scripture hath said, out of his belly shall flow rivers of living water."
        }
      ],
      quote: "When living water flows through you, barrenness turns into fruitfulness and dead places come alive.",
      story: [
        "Ezekiel saw a river flowing from the sanctuary. Wherever the river went, dead waters were healed, fish lived in abundance, and trees bore fruit every month."
      ],
      body: [
        "Living Water Part 2 is about overflow and impact. God never intended for you to be a stagnant pond; He wants you to be a river of blessing to your family, community, and nation.",
        "When the river of the Spirit flows through you, people, situations, and destinies around you receive life and healing.",
        "Do not block the flow through unforgiveness, sin, or fear. Yield to the Holy Spirit so that everything you touch comes alive."
      ],
      action: "Ask God to make you a channel of His river to someone around you today.",
      prayer: "Heavenly Father, make me a river of living water. Let Your Spirit flow through me to heal, restore, and bring life to dry places around me. Use me for Your glory, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-28",
      dayLabel: "28th Dec",
      dateFull: "Monday, 28th December 2026",
      title: "Daily Dose: How to Remain Steadfast",
      topic: "How to Remain Steadfast",
      scriptures: [
        {
          ref: "1 Corinthians 15:58 (KJV)",
          text: "Therefore, my beloved brethren, be ye stedfast, unmoveable, always abounding in the work of the Lord, forasmuch as ye know that your labour is not in vain in the Lord."
        },
        {
          ref: "Hebrews 10:23 (KJV)",
          text: "Let us hold fast the profession of our faith without wavering; (for he is faithful that promised;)"
        }
      ],
      quote: "Steadfastness is holding firmly to God and His Word when everything around you shakes.",
      story: [
        "A lighthouse does not move because the sea is stormy; its light shines brightest in the dark. God calls us to be immovable in Him."
      ],
      body: [
        "To remain steadfast, you must build your life on the rock of God’s Word, stay in fellowship with believers, and keep your eyes on Jesus.",
        "Storms will come, but those who endure to the end shall be saved. Do not abandon your post or your faith in the heat of trial.",
        "Your labour in the Lord is never in vain. Keep abounding in His work, knowing He rewards those who diligently seek Him."
      ],
      action: "Anchor your day in the Word and refuse to waver in unbelief.",
      prayer: "Father, strengthen me to remain steadfast and unmoveable. Keep my eyes fixed on Jesus and my heart firmly established in Your Word. I will not give up, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-29",
      dayLabel: "29th Dec",
      dateFull: "Tuesday, 29th December 2026",
      title: "Daily Dose: God Cannot Use a Mediocre — Be Ready",
      topic: "God Cannot Use a Mediocre, Be Ready",
      scriptures: [
        {
          ref: "2 Timothy 2:15 (KJV)",
          text: "Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth."
        },
        {
          ref: "2 Timothy 2:20-21 (KJV)",
          text: "But in a great house there are not only vessels of gold and of silver, but also of wood and of earth; and some to honour, and some to dishonour. If a man therefore purge himself from these, he shall be a vessel unto honour, sanctified, and meet for the master’s use, and prepared unto every good work."
        }
      ],
      quote: "Excellence in the Kingdom is not pride; it is readiness for the Master’s use.",
      story: [
        "A builder does not use cracked, dirty stones for the foundation of a palace. God seeks prepared, purified, and diligent vessels for His greatest works."
      ],
      body: [
        "Mediocrity is not just laziness; it is an insult to the God who gave you His Spirit and His Word. God cannot use a vessel that is half-hearted or unprepared.",
        "Be ready by purging yourself from sin, studying the Word diligently, and sharpening your skills for the Lord.",
        "Do not wait until the last moment to prepare. God is looking for workmen and women who are ready for every good work."
      ],
      action: "Evaluate one area where you have been giving God second-best and upgrade it today.",
      prayer: "Lord, deliver me from every form of mediocrity and spiritual laziness. Purge me and prepare me as a vessel of honour, ready for Your Master’s use and every good work, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-30",
      dayLabel: "30th Dec",
      dateFull: "Wednesday, 30th December 2026",
      title: "Daily Dose: Apply Wisdom with Intentionality in Serving God",
      topic: "Apply Wisdom with Intentionality in Serving God",
      scriptures: [
        {
          ref: "Proverbs 4:7 (KJV)",
          text: "Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding."
        },
        {
          ref: "Colossians 3:23 (KJV)",
          text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men;"
        }
      ],
      quote: "Passion moves you, but wisdom and intentionality position your passion for lasting fruit.",
      story: [
        "A farmer does not scatter seed carelessly on rocks; he prepares soil, watches seasons, and waters with intention. Serving God requires both a burning heart and a wise mind."
      ],
      body: [
        "God values wisdom. Serving Him aimlessly or carelessly wastes the gifts He placed in your hands.",
        "Apply wisdom in your relationships, resources, time, and ministry. Be intentional about how you serve—plan well, stay accountable, and work heartily as unto the Lord.",
        "When you combine prayer with strategy and spiritual intelligence, your service becomes fruitful and pleasing to God."
      ],
      action: "Plan one specific, intentional action for God today.",
      prayer: "Father, give me wisdom and understanding. Help me serve You with intentionality, excellence, and a pure heart, doing all things heartily as unto You, in Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    },
    {
      date: "2026-12-31",
      dayLabel: "31st Dec",
      dateFull: "Thursday, 31st December 2026",
      title: "Daily Dose: Finishing the Year in His Love & Gratitude",
      topic: "Crossing Over in His Love and Faithfulness",
      scriptures: [
        {
          ref: "Psalm 65:11 (KJV)",
          text: "Thou crownest the year with thy goodness; and thy paths drop fatness."
        },
        {
          ref: "Lamentations 3:22-23 (KJV)",
          text: "It is of the LORD’S mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness."
        }
      ],
      quote: "Crossing over into a new season requires a heart of gratitude, a clean slate of repentance, and an altar of renewed consecration.",
      story: [
        "Before every great dawn, the night must be surrendered to God. As this year closes, we do not cross over with the baggage of the past; we cross over with thanksgiving and fresh fire."
      ],
      body: [
        "As 2026 ends today, pause to thank God for His faithfulness, mercy, and preservation throughout the year.",
        "Forgive yourself and others; lay every regret and every burden on the altar. Do not carry old weights into the new season.",
        "Reconsecrate yourself to God. Ask for fresh grace, renewed vision, and living water for the year ahead."
      ],
      action: "Write down three major testimonies from 2026 and present your heart afresh to God for the new year.",
      prayer: "Faithful Father, thank You for crowning 2026 with Your goodness. I surrender the past and receive Your mercy. As I step into the new season, keep me in Your love, obedience, and fire. In Jesus’ name. Amen.",
      signature: "FSM Devotional!!!"
    }
  ];

  var activeIndex = 0;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderDayButtons() {
    daysBox.innerHTML = DEVOTIONALS.map(function (d, i) {
      return (
        '<button class="dev-day-btn' +
        (i === activeIndex ? " active" : "") +
        '" data-idx="' +
        i +
        '">' +
        d.dayLabel +
        " <small>" +
        esc(d.topic.slice(0, 18)) +
        (d.topic.length > 18 ? "…" : "") +
        "</small></button>"
      );
    }).join("");

    daysBox.querySelectorAll(".dev-day-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeIndex = +btn.dataset.idx;
        renderDayButtons();
        renderActiveDevotional();
      });
    });
  }

  function renderActiveDevotional() {
    var d = DEVOTIONALS[activeIndex];
    if (!d) return;

    var scripturesHtml = d.scriptures
      .map(function (s) {
        return (
          '<div class="dev-scripture-item">' +
          "<p>“" +
          esc(s.text) +
          "”</p>" +
          "<cite>— " +
          esc(s.ref) +
          "</cite></div>"
        );
      })
      .join("");

    var storyHtml = d.story
      .map(function (p) {
        return "<p>" + esc(p) + "</p>";
      })
      .join("");

    var bodyHtml = d.body
      .map(function (p) {
        return "<p>" + esc(p) + "</p>";
      })
      .join("");

    reader.innerHTML =
      '<div class="dev-meta-row">' +
      '<span class="dev-date-badge">' +
      esc(d.dateFull) +
      "</span>" +
      '<span class="dev-brand-tag">FSM Daily Dose</span>' +
      "</div>" +
      '<h3 class="dev-title">' +
      esc(d.title) +
      "</h3>" +
      '<p class="dev-topic">Topic: ' +
      esc(d.topic) +
      "</p>" +
      '<div class="dev-scripture-block">' +
      "<h4>Bible Reference</h4>" +
      scripturesHtml +
      "</div>" +
      '<div class="dev-quote">' +
      esc(d.quote) +
      "</div>" +
      '<div class="dev-story">' +
      storyHtml +
      "</div>" +
      '<div class="dev-body">' +
      bodyHtml +
      "</div>" +
      '<div class="dev-callout">' +
      esc(d.action) +
      "</div>" +
      '<div class="dev-prayer">' +
      "<h4>🙏 Prayer</h4>" +
      "<p>" +
      esc(d.prayer) +
      "</p>" +
      "</div>" +
      '<div class="dev-signature">' +
      esc(d.signature) +
      "</div>";
  }

  renderDayButtons();
  renderActiveDevotional();
})();