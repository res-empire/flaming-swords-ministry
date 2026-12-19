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
 