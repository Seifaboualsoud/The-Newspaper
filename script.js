const AUTHORS = [
  "Seif Aboualsoud",
  "Smiley",
  "Khaled El maglawi",
  "Sana Wexler",
  "Avery Cho",
  "Ivo Marquez",
  "Kiran Okoye",
  "Leila Farrow",
];

function $(sel, root = document) {
  return root.querySelector(sel);
}

function $all(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatDate(d) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(d);
}

function formatTime(d) {
  return new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(d);
}

function minutesAgoLabel(minAgo) {
  if (minAgo < 2) return "Just now";
  if (minAgo < 60) return `${minAgo} min ago`;
  const h = Math.round(minAgo / 60);
  return `${h} hr ago`;
}

function makeIssueLine(date) {
  const y = date.getFullYear();
  const start = new Date(y, 0, 1);
  const diff = Math.floor((date - start) / (24 * 60 * 60 * 1000));
  const dayOfYear = diff + 1;
  const issue = String(dayOfYear).padStart(3, "0");
  return `Issue ${issue}, ${y}`;
}

function buildEdition() {
  const now = new Date();
  const mk = (minAgo, base) => {
    const time = new Date(now.getTime() - minAgo * 60 * 1000);
    return { ...base, minAgo, time };
  };

  const items = [
    mk(18, {
      id: "lead-001",
      category: "City",
      title: "A new night market turns an empty lot into a weekly ritual",
      dek: "City · Vendors, music, and a simple idea: make the neighborhood walkable again.",
      author: pick(AUTHORS),
      location: "Old Town",
      quote: "“Good streets feel like an invitation.”",
      body: [
        "By late afternoon, the first lights appeared—warm bulbs strung between poles like a promise.",
        "What used to be an empty lot is now a weekly night market with food, small crafts, and room to linger.",
        "Organizers say the goal is simple: create a place where neighbors can meet without needing an occasion.",
        "Some residents arrived out of curiosity and stayed for the music. Others came to shop and found themselves talking.",
        "City officials are watching turnout closely as the project becomes a test case for small-scale public space.",
        "If the market lasts, the real outcome may be quieter than revenue: a habit of showing up.",
      ],
    }),
    mk(42, {
      id: "wld-002",
      category: "World",
      title: "Coastal towns adopt a shared emergency plan as storms intensify",
      dek: "World · A regional pact aims to move supplies faster and share shelters across borders.",
      author: pick(AUTHORS),
      location: "Harbor District",
      quote: "“Preparedness is a team sport.”",
      body: [
        "Leaders from several coastal towns signed a shared emergency plan focused on evacuation routes and supply staging.",
        "The agreement standardizes radio protocols and sets clear triggers for when neighboring shelters open.",
        "Supporters say the pact reduces duplication and helps smaller communities respond like larger ones.",
        "Critics want more clarity on funding and long-term maintenance of equipment and training.",
        "For residents, the changes may be most visible in drills and signage appearing over the coming months.",
        "Officials say the first test will come soon enough: the season’s forecast remains unsettled.",
      ],
    }),
    mk(65, {
      id: "tch-003",
      category: "Tech",
      title: "A privacy update makes app permissions easier to review in one place",
      dek: "Tech · One screen, fewer surprises, and a clearer way to revoke access.",
      author: pick(AUTHORS),
      location: "Downtown",
      quote: "“Settings should be readable, not hidden.”",
      body: [
        "A new update groups app permissions into a single dashboard that can be filtered by type and last-used date.",
        "Users can see which apps accessed location, microphone, or contacts—along with a simple off switch.",
        "Developers say the change should reduce confusion and make it easier to spot outdated permissions.",
        "Privacy advocates welcomed the redesign but urged more transparency around background activity.",
        "The rollout is expected to reach most devices over the next few weeks.",
        "In the meantime, experts recommend reviewing any app that hasn’t been opened recently but still has access.",
      ],
    }),
    mk(90, {
      id: "cul-004",
      category: "Culture",
      title: "The museum’s smallest exhibit becomes its most talked-about room",
      dek: "Culture · A tiny gallery invites visitors to slow down—and it’s working.",
      author: pick(AUTHORS),
      location: "Riverside",
      quote: "“A little space can hold a lot of attention.”",
      body: [
        "The museum’s newest exhibit isn’t a grand hall—it’s a small room with fewer than a dozen pieces.",
        "Curators designed it for quiet viewing, with seating placed to encourage longer stays.",
        "Visitors describe the experience as less like browsing and more like listening.",
        "Staff say the room’s popularity surprised them, especially among younger guests.",
        "The exhibit will run through the season, with rotating works chosen for texture and detail.",
        "Sometimes the headline is scale; sometimes it’s restraint.",
      ],
    }),
    mk(120, {
      id: "spt-005",
      category: "Sports",
      title: "An underdog club wins with defense, patience, and a late set piece",
      dek: "Sports · The match stayed quiet—until it didn’t.",
      author: pick(AUTHORS),
      location: "Hillcrest",
      quote: "“We didn’t rush. We waited for the right moment.”",
      body: [
        "The first half offered few chances, with both sides pressing carefully and protecting space.",
        "After the break, the underdog club adjusted its shape and forced play to the wings.",
        "The decisive moment came from a late corner: a near-post run and a clean header.",
        "Fans erupted not because it was flashy, but because it was earned.",
        "Coaches praised discipline and preparation in the post-match talk.",
        "Next week’s fixture will test whether the approach travels as well as it held at home.",
      ],
    }),
    mk(150, {
      id: "cty-006",
      category: "City",
      title: "New bus lanes cut downtown travel time during rush hour",
      dek: "City · Early numbers show smoother trips and fewer bottlenecks at key intersections.",
      author: pick(AUTHORS),
      location: "Downtown",
      quote: "“Reliability is the real luxury.”",
      body: [
        "Dedicated bus lanes went live downtown this week, targeting the most congested corridors.",
        "Transit staff say the improvement is already visible in headway consistency and fewer late arrivals.",
        "Drivers are still adjusting to new markings and turn restrictions near major stops.",
        "Businesses expressed mixed views, with some praising foot traffic and others concerned about curb access.",
        "The city plans to review data after 30 days and make small changes before expanding the program.",
        "For riders, the biggest difference is simple: less waiting and fewer surprises.",
      ],
    }),
    mk(190, {
      id: "wld-007",
      category: "World",
      title: "A cross-border rail schedule aligns for the first time in a decade",
      dek: "World · Timing tweaks reduce missed connections and shorten layovers.",
      author: pick(AUTHORS),
      location: "North Gate",
      quote: "“Coordination is infrastructure too.”",
      body: [
        "Rail operators agreed to align schedules across borders, a change travelers have requested for years.",
        "The update is mostly about timing—departures shifted by minutes, not hours.",
        "Even small adjustments can cut missed connections and make long trips feel less fragile.",
        "Officials said the plan required months of negotiation and testing across systems.",
        "Passenger groups welcomed the change and asked for clearer station signage to match.",
        "The first week will be a practical test, but optimism is high.",
      ],
    }),
    mk(230, {
      id: "tch-008",
      category: "Tech",
      title: "A local startup opens its workshop for free weekend repairs",
      dek: "Tech · Bring your device, learn a skill, leave with a working screen.",
      author: pick(AUTHORS),
      location: "Riverside",
      quote: "“Fixing things is a kind of community.”",
      body: [
        "A small startup is hosting free weekend repair sessions focused on phones, laptops, and small appliances.",
        "Volunteers teach basic troubleshooting and safe part replacement, with tools provided on-site.",
        "Organizers say the goal is to reduce waste and help people feel less dependent on expensive replacements.",
        "Slots are limited, and visitors are encouraged to arrive early with backups of important data.",
        "The team plans to publish simple guides for common fixes later this month.",
        "For many attendees, the best part was not the repair—it was learning how it works.",
      ],
    }),
  ];

  const hero = items[0];
  const rest = items.slice(1);
  return { now, hero, rest };
}

function renderHero(hero) {
  const el = $("#heroCard");
  const dotClass = hero.category === "World" || hero.category === "City" ? "" : "pill--alt";

  el.innerHTML = `
    <div class="hero__inner">
      <div class="hero__main">
        <div class="pillrow">
          <span class="pill ${dotClass}">
            <span class="pill__dot" aria-hidden="true"></span>
            <span>${escapeHtml(hero.category)}</span>
          </span>
          <span class="pill">
            <span class="pill__dot" style="background: var(--accent2); box-shadow: 0 0 0 4px rgba(31,95,115,.18)" aria-hidden="true"></span>
            <span>Lead</span>
          </span>
        </div>
        <h2 class="headline">${escapeHtml(hero.title)}</h2>
        <p class="dek">${escapeHtml(hero.dek)}</p>
        <div class="byline">
          <span>By <b>${escapeHtml(hero.author)}</b></span>
          <span class="dot" aria-hidden="true">•</span>
          <span>${escapeHtml(hero.location)}</span>
          <span class="dot" aria-hidden="true">•</span>
          <span>${minutesAgoLabel(hero.minAgo)}</span>
        </div>
      </div>
      <aside class="hero__aside" aria-label="Sidebar">
        <h3 class="aside__title">Editor’s margin</h3>
        <p class="aside__blurb">A quick guide: use the search and sections to find a story, then open it in the reader.</p>
        <blockquote class="aside__quote">
          <p>${escapeHtml(hero.quote)}</p>
          <footer>— The Desk</footer>
        </blockquote>
      </aside>
    </div>
    <div class="hero__actions">
      <div class="meta-line">Updated ${formatTime(hero.time)} · ${escapeHtml(hero.location)}</div>
      <button class="btn" type="button" data-read="${hero.id}">Read more</button>
    </div>
  `;
}

function renderCards(cards) {
  const grid = $("#cardsGrid");
  if (!cards.length) {
    grid.innerHTML = `<div class="empty">No stories match your search. Try a different keyword or section.</div>`;
    return;
  }

  grid.innerHTML = cards
    .map((a) => {
      return `
        <article class="card" data-article="${a.id}">
          <div class="card__top">
            <span class="card__tag">${escapeHtml(a.category)}</span>
            <span class="card__time">${minutesAgoLabel(a.minAgo)}</span>
          </div>
          <div class="card__body">
            <h3 class="card__title">${escapeHtml(a.title)}</h3>
            <p class="card__summary">${escapeHtml(a.dek)}</p>
          </div>
          <div class="card__bottom">
            <button class="link" type="button" data-read="${a.id}">Read</button>
            <span class="card__author">${escapeHtml(a.author)}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderWire(items) {
  const list = $("#wireList");
  const take = items.slice(0, 7);
  list.innerHTML = take
    .map((a) => {
      return `
        <li>
          <b>${escapeHtml(a.category)}:</b> ${escapeHtml(shorten(a.title, 72))}
          <small>${escapeHtml(a.location)} · ${minutesAgoLabel(a.minAgo)}</small>
        </li>
      `;
    })
    .join("");
}

function renderTicker(items) {
  const headline = items
    .slice(0, 8)
    .map((a) => `◆ ${a.category.toUpperCase()}: ${a.title}`)
    .join("   ");
  $("#tickerMarquee").textContent = headline;
}

function shorten(s, max) {
  if (s.length <= max) return s;
  return `${s.slice(0, max - 1).trimEnd()}…`;
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function openArticleModal(article) {
  const modal = $("#articleModal");
  const content = $("#modalContent");

  content.innerHTML = `
    <div class="modal__kicker">
      <span class="card__tag" style="background:linear-gradient(90deg, var(--accent), #c93434)">${escapeHtml(
        article.category
      )}</span>
      <span>By <b>${escapeHtml(article.author)}</b></span>
      <span class="dot" aria-hidden="true">•</span>
      <span>${escapeHtml(article.location)}</span>
      <span class="dot" aria-hidden="true">•</span>
      <span>${formatTime(article.time)}</span>
    </div>
    <h2 class="modal__title">${escapeHtml(article.title)}</h2>
    <div class="modal__body">
      ${article.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
    </div>
  `;

  if (typeof modal.showModal === "function") modal.showModal();
  else alert("Your browser doesn't support <dialog>. Try a modern browser.");
}

function boot() {
  const { now, hero, rest } = buildEdition();
  const edition = [hero, ...rest];
  window.__edition = edition;

  $("#todayMeta").textContent = formatDate(now);
  $("#issueLine").textContent = makeIssueLine(now);

  renderHero(hero);
  renderCards(rest);
  renderWire(edition);
  renderTicker(edition);

  // Tabs
  let activeCategory = "All";
  let query = "";

  function applyFilters() {
    const q = query.trim().toLowerCase();
    const base = rest;
    const filtered = base.filter((a) => {
      if (activeCategory !== "All" && a.category !== activeCategory) return false;
      if (!q) return true;
      const hay = `${a.title} ${a.dek} ${a.author} ${a.location}`.toLowerCase();
      return hay.includes(q);
    });

    renderCards(filtered);
  }

  $all(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      $all(".tab").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      activeCategory = btn.dataset.category || "All";
      applyFilters();
    });
  });

  $("#searchInput").addEventListener("input", (e) => {
    query = e.target.value || "";
    applyFilters();
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-read]");
    if (!btn) return;
    const id = btn.getAttribute("data-read");
    const article = edition.find((a) => a.id === id);
    if (article) openArticleModal(article);
  });
}

document.addEventListener("DOMContentLoaded", boot);

