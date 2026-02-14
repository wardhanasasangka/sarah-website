const toneMap = {
  writing: "tone-writing",
  reviews: "tone-reviews",
  art: "tone-art",
  music: "tone-music",
  other: "tone-other",
};

const badgeColors = [
  "var(--accent-pink)",
  "var(--accent-blue)",
  "var(--accent-peach)",
  "var(--accent-green)",
];

function createNode(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function labelForKind(kind) {
  if (kind === "doc") return "Read";
  if (kind === "video") return "Watch";
  if (kind === "image") return "View";
  if (kind === "audio") return "Listen";
  return "Open";
}

function safeLink(url) {
  if (!url) return "#";
  return url;
}

function renderHero(content) {
  document.getElementById("heroKicker").textContent = content.hero.kicker;
  document.getElementById("siteTitle").textContent = content.hero.title;
  document.getElementById("siteSubtitle").textContent = content.hero.subtitle;
  document.getElementById("footerText").textContent = content.footer;

  const badges = document.getElementById("heroBadges");
  content.hero.badges.forEach((badge, idx) => {
    const node = createNode("span", "badge", badge);
    node.style.borderColor = badgeColors[idx % badgeColors.length];
    badges.appendChild(node);
  });
}

function renderSection(section, index) {
  const sectionNode = createNode(
    "section",
    `section ${toneMap[section.tone] || "tone-other"}`
  );
  const title = createNode("h2", "section__title");
  title.textContent = `${section.icon || "Sparkles"} ${section.title}`;
  sectionNode.appendChild(title);

  const cards = createNode("div", "cards");

  section.items.forEach((item) => {
    const card = createNode("article", "card");
    card.style.animationDelay = `${index * 0.04}s`;

    card.appendChild(createNode("h3", "card__title", item.title));

    if (item.meta) {
      card.appendChild(createNode("p", "card__meta", item.meta));
    }
    if (item.description) {
      card.appendChild(createNode("p", "card__desc", item.description));
    }

    const actions = createNode("div", "card__actions");
    let embedTarget = null;

    if (item.embedUrl) {
      const embedBtn = createNode("button", "btn btn--inline", "Read Here");
      embedBtn.type = "button";
      embedTarget = createNode("div", "card__embed");
      const frame = createNode("iframe", "card__iframe");
      frame.loading = "lazy";
      frame.src = safeLink(item.embedUrl);
      frame.title = `${item.title} preview`;
      embedTarget.appendChild(frame);
      embedBtn.addEventListener("click", () => {
        const open = embedTarget.classList.toggle("is-open");
        embedBtn.textContent = open ? "Hide Preview" : "Read Here";
      });
      actions.appendChild(embedBtn);
    }

    const openBtn = createNode("a", "btn", labelForKind(item.kind));
    openBtn.href = safeLink(item.url);
    openBtn.target = "_blank";
    openBtn.rel = "noopener noreferrer";
    actions.appendChild(openBtn);

    if (item.driveEditUrl) {
      const editBtn = createNode("a", "btn", "Edit in Drive");
      editBtn.href = safeLink(item.driveEditUrl);
      editBtn.target = "_blank";
      editBtn.rel = "noopener noreferrer";
      actions.appendChild(editBtn);
    }

    card.appendChild(actions);
    if (embedTarget) {
      card.appendChild(embedTarget);
    }
    cards.appendChild(card);
  });

  sectionNode.appendChild(cards);
  return sectionNode;
}

function init() {
  try {
    const content = window.SARAH_CONTENT;
    if (!content) {
      throw new Error("Missing window.SARAH_CONTENT");
    }
    renderHero(content);

    const sectionsRoot = document.getElementById("sections");
    content.sections.forEach((section, idx) => {
      sectionsRoot.appendChild(renderSection(section, idx));
    });
  } catch (err) {
    const root = document.getElementById("sections");
    root.appendChild(
      createNode(
        "p",
        "",
        "Could not load content. Check that content/content.js exists."
      )
    );
    console.error(err);
  }
}

init();
