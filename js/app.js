/* =========================================================
   FLAMING SWORDS MINISTRY — APP SCRIPT
   1. CONFIG
   2. CONTENT DATA (including 6 Audiomack Podcasts)
   3. HELPERS
   4. LINK BINDINGS (WhatsApp / Telegram)
   5. EMBEDS (YouTube / Mixlr)
   6. RENDER MANDATES
   7. RENDER BLOG
   8. MWS COUNTDOWN
   9. MEDIA TABS & PLAYER (Audiomack Embed + Fallback)
   10. ANIMATIONS & PARALLAX
   11. SCROLL PROGRESS
   12. INTERSECTION OBSERVER (REVEAL)
   13. HASH ROUTER & MOBILE MENU
   14. TESTIMONY TYPEWRITER SHOWCASE
   15. HPC LIVE STATUS (Wed & Thu · 9:00 PM WAT)
   ========================================================= */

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

  var day = wat.getDay(); // 0=Sun, 3=Wed, 4=Thu
  var hour = wat.getHours();

  var isWedOrThu = day === 3 || day === 4;
  var isLiveWindow = isWedOrThu && hour >= 20; // from 8:00 PM WAT

  if (isLiveWindow) {
    statusEl.textContent = "LIVE NOW · Wed & Thu 9:00 PM (WAT)";
  } else {
    statusEl.textContent = "Every Wed & Thu · 9:00 PM (WAT)";
  }
})();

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

/* Podcasts: [title, source, duration-seconds, mp3Url, audiomackEmbedUrl] */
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
];

/* Daily Devotionals: [title, scripture/source, duration-seconds] */
var DEV = [
  ["Day 1 · More Than a Conqueror", "Romans 8:37", 300],
  ["Day 2 · Mind Renewed, Calling Secure", "Daily devotional", 280],
  ["Day 3 · Command Your Day", "Daily devotional", 310]
];

/* Daily Hymnals: [title, source, duration-seconds] */
var HYM = [
  ["Hymn title one", "Hymnal", 210],
  ["Hymn title two", "Hymnal", 195],
  ["Hymn title three", "Hymnal", 230]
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
  }, 2600);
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
   9. MEDIA TABS & PLAYER (AUDIOMACK EMBED + FALLBACK)
   ========================================================= */
var TABS = [
    ["pod", "Podcasts"],
    ["dev", "Daily Devotionals"],
    ["hym", "Daily Hymnals"]
  ],
  cur = null,
  tab = "pod",
  tm = null,
  aud = null,
  pos = 0,
  playing = false;

function getTabData(key) {
  return { pod: POD, dev: DEV, hym: HYM }[key];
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
  return (
    '<iframe src="' +
    item[4] +
    '" scrolling="no" width="100%" height="252" frameborder="0" title="' +
    item[0] +
    '"></iframe>'
  );
}

function drawPanel(fresh) {
  var panel = $("#panel");
  if (!panel) return;

  panel.className = fresh ? "fresh" : "";
  var html = "";

  /* Audiomack player slot at top of Podcasts tab */
  if (tab === "pod") {
    var activePod =
      cur && cur.k === "pod" && cur.t && cur.t[4]
        ? cur.t
        : POD.find(function (p) {
            return p[4];
          });

    html +=
      '<div class="am-featured">' +
      '<div class="am-header"><span class="kicker">NOW PLAYING · AUDIOMACK' +
      (activePod ? " · " + activePod[0].toUpperCase() : "") +
      "</span></div>" +
      '<div id="amEmbedBox" class="am-embed-box">' +
      (activePod ? buildAudiomackIframe(activePod) : "") +
      "</div></div>";
  }

  if (tab === "dev") {
    html +=
      '<div class="txt" style="margin-bottom:28px">' +
      "<h3>Today’s devotional</h3>" +
      "<cite>Romans 8:37 (KJV)</cite>" +
      "<p>“Nay, in all these things we are more than conquerors through him that loved us.”</p>" +
      "</div>";
  }

  if (tab === "hym") {
    html +=
      '<div class="txt" style="margin-bottom:28px">' +
      "<h3>Hymn title</h3>" +
      "<cite>Flaming Swords Hymnal</cite>" +
      "<p>Paste hymn text here.</p>" +
      "</div>";
  }

  html +=
    '<div class="list">' +
    getTabData(tab)
      .map(function (t, i) {
        var on = cur && cur.k === tab && cur.i === i;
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
          (t[4] ? " · Audiomack" : " · " + mmss(t[2])) +
          "</small></div></div>"
        );
      })
      .join("") +
    "</div>";

  panel.innerHTML = html;

  $$("#panel .ic").forEach(function (b) {
    b.onclick = function () {
      selectItem(tab, +b.dataset.i);
    };
  });
}

function selectItem(key, index) {
  var item = getTabData(key)[index];

  /* Audiomack embedded podcast */
  if (item && item[4]) {
    if (cur && cur.k === key && cur.i === index) {
      return; // already loaded in the Audiomack box
    }

    stopPlayback();
    cur = { k: key, i: index, t: item };
    playing = true;

    var p = $("#player");
    if (p) p.hidden = true;

    drawPanel(true);
    return;
  }

  if (cur && cur.k === key && cur.i === index) {
    togglePlay();
    return;
  }

  stopPlayback();
  cur = { k: key, i: index, t: item };
  pos = 0;
  drawPlayer();
  togglePlay();
}

function stopPlayback() {
  clearInterval(tm);
  playing = false;
  if (aud) {
    aud.pause();
    aud = null;
  }
}

function togglePlay() {
  if (!cur || cur.t[4]) return;
  playing = !playing;
  clearInterval(tm);

  if (playing) {
    tm = setInterval(function () {
      pos += 1;
      if (pos >= cur.t[2]) {
        pos = 0;
        playing = false;
        clearInterval(tm);
      }
      updatePlayer();
    }, 1000);
  }

  updatePlayer();
  drawPanel();
}

function drawPlayer() {
  var p = $("#player");
  if (!p || !cur) return;
  if (cur.t[4]) {
    p.hidden = true;
    return;
  }

  p.hidden = false;
  p.innerHTML =
    '<button class="pp" id="pp" aria-label="Play or pause"></button>' +
    "<div>" +
    '<small>Now playing <span class="eq"><i></i><i></i><i></i><i></i></span></small>' +
    "<h3>" +
    cur.t[0] +
    "</h3>" +
    '<div class="bar" id="bar"><i id="fill"></i></div>' +
    '<div class="tm"><span id="t1">0:00</span><span>' +
    mmss(cur.t[2]) +
    "</span></div></div>";

  $("#pp").onclick = togglePlay;

  $("#bar").onclick = function (e) {
    var r = this.getBoundingClientRect();
    pos = ((e.clientX - r.left) / r.width) * cur.t[2];
    updatePlayer();
  };

  updatePlayer();
}

function updatePlayer() {
  if (!cur || cur.t[4]) return;

  var playerBox = $("#player");
  if (playerBox) playerBox.classList.toggle("pl", playing);

  var pp = $("#pp");
  if (pp) pp.innerHTML = ico(playing ? "pause" : "play");

  var fill = $("#fill");
  if (fill) fill.style.width = (pos / cur.t[2]) * 100 + "%";

  var t1 = $("#t1");
  if (t1) t1.textContent = mmss(pos);
}

/* Download list */
var dlBox = $("#dl");
if (dlBox) {
  dlBox.innerHTML = POD.concat(DEV, HYM)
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
        timer = setTimeout(tick, 2200);
        return;
      }
      timer = setTimeout(tick, 38);
    } else {
      el.textContent = current.slice(0, cIndex - 1);
      cIndex--;

      if (cIndex === 0) {
        deleting = false;
        tIndex = (tIndex + 1) % TESTIMONIES.length;
        timer = setTimeout(tick, 450);
        return;
      }
      timer = setTimeout(tick, 18);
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