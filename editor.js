function byId(id) {
  return document.getElementById(id);
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function input(labelText, value, onChange, type = "text") {
  const wrap = document.createElement("div");
  const label = document.createElement("label");
  label.textContent = labelText;
  const el = document.createElement("input");
  el.type = type;
  el.value = value || "";
  el.addEventListener("input", (e) => onChange(e.target.value));
  wrap.appendChild(label);
  wrap.appendChild(el);
  return wrap;
}

function textarea(labelText, value, onChange) {
  const wrap = document.createElement("div");
  const label = document.createElement("label");
  label.textContent = labelText;
  const el = document.createElement("textarea");
  el.value = value || "";
  el.addEventListener("input", (e) => onChange(e.target.value));
  wrap.appendChild(label);
  wrap.appendChild(el);
  return wrap;
}

function makeSelect(labelText, value, options, onChange) {
  const wrap = document.createElement("div");
  const label = document.createElement("label");
  label.textContent = labelText;
  const el = document.createElement("select");
  options.forEach((opt) => {
    const o = document.createElement("option");
    o.value = opt;
    o.textContent = opt;
    if (opt === value) o.selected = true;
    el.appendChild(o);
  });
  el.addEventListener("change", (e) => onChange(e.target.value));
  wrap.appendChild(label);
  wrap.appendChild(el);
  return wrap;
}

let data = clone(window.SARAH_CONTENT || {});

function render() {
  const root = byId("app");
  root.innerHTML = "";

  const heroPanel = document.createElement("section");
  heroPanel.className = "panel";
  heroPanel.innerHTML = "<h2>Hero</h2>";

  const heroGrid = document.createElement("div");
  heroGrid.className = "row";
  heroGrid.appendChild(
    input("Kicker", data.hero.kicker, (v) => (data.hero.kicker = v))
  );
  heroGrid.appendChild(
    input("Title", data.hero.title, (v) => (data.hero.title = v))
  );
  heroGrid.appendChild(
    input("Footer", data.footer, (v) => (data.footer = v))
  );
  heroPanel.appendChild(heroGrid);
  heroPanel.appendChild(
    textarea("Subtitle", data.hero.subtitle, (v) => (data.hero.subtitle = v))
  );
  heroPanel.appendChild(
    input("Badges (comma separated)", data.hero.badges.join(", "), (v) => {
      data.hero.badges = v
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);
    })
  );
  root.appendChild(heroPanel);

  data.sections.forEach((section, sIdx) => {
    const sectionPanel = document.createElement("section");
    sectionPanel.className = "panel";

    const header = document.createElement("div");
    header.className = "actions";
    const title = document.createElement("h2");
    title.textContent = `Section ${sIdx + 1}`;
    title.style.margin = "0";
    header.appendChild(title);

    const upBtn = document.createElement("button");
    upBtn.textContent = "Move Up";
    upBtn.disabled = sIdx === 0;
    upBtn.addEventListener("click", () => {
      if (sIdx === 0) return;
      const tmp = data.sections[sIdx - 1];
      data.sections[sIdx - 1] = data.sections[sIdx];
      data.sections[sIdx] = tmp;
      render();
    });
    header.appendChild(upBtn);

    const downBtn = document.createElement("button");
    downBtn.textContent = "Move Down";
    downBtn.disabled = sIdx === data.sections.length - 1;
    downBtn.addEventListener("click", () => {
      if (sIdx >= data.sections.length - 1) return;
      const tmp = data.sections[sIdx + 1];
      data.sections[sIdx + 1] = data.sections[sIdx];
      data.sections[sIdx] = tmp;
      render();
    });
    header.appendChild(downBtn);

    const removeSectionBtn = document.createElement("button");
    removeSectionBtn.textContent = "Delete Section";
    removeSectionBtn.className = "danger";
    removeSectionBtn.addEventListener("click", () => {
      data.sections.splice(sIdx, 1);
      render();
    });
    header.appendChild(removeSectionBtn);
    sectionPanel.appendChild(header);

    const sectionGrid = document.createElement("div");
    sectionGrid.className = "row";
    sectionGrid.appendChild(
      input("Section Title", section.title, (v) => (section.title = v))
    );
    sectionGrid.appendChild(
      input("Icon Word", section.icon, (v) => (section.icon = v))
    );
    sectionGrid.appendChild(
      makeSelect(
        "Tone",
        section.tone,
        ["writing", "reviews", "art", "music", "other"],
        (v) => (section.tone = v)
      )
    );
    sectionPanel.appendChild(sectionGrid);

    section.items.forEach((item, iIdx) => {
      const itemBox = document.createElement("div");
      itemBox.className = "item";
      itemBox.appendChild(
        input("Title", item.title, (v) => (item.title = v))
      );
      itemBox.appendChild(
        makeSelect("Kind", item.kind, ["doc", "video", "image", "audio", "link"], (v) => (item.kind = v))
      );
      itemBox.appendChild(input("Meta", item.meta, (v) => (item.meta = v)));
      itemBox.appendChild(
        textarea("Description", item.description, (v) => (item.description = v))
      );
      itemBox.appendChild(input("URL", item.url, (v) => (item.url = v)));
      itemBox.appendChild(
        input("Drive Edit URL", item.driveEditUrl || "", (v) => {
          item.driveEditUrl = v || undefined;
        })
      );
      itemBox.appendChild(
        input("Embed URL", item.embedUrl || "", (v) => {
          item.embedUrl = v || undefined;
        })
      );

      const itemActions = document.createElement("div");
      itemActions.className = "actions";

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete Item";
      delBtn.className = "danger";
      delBtn.addEventListener("click", () => {
        section.items.splice(iIdx, 1);
        render();
      });
      itemActions.appendChild(delBtn);
      itemBox.appendChild(itemActions);
      sectionPanel.appendChild(itemBox);
    });

    const addItem = document.createElement("button");
    addItem.textContent = "Add Item";
    addItem.addEventListener("click", () => {
      section.items.push({
        title: "New item",
        kind: "doc",
        meta: "",
        description: "",
        url: "",
      });
      render();
    });
    sectionPanel.appendChild(addItem);

    root.appendChild(sectionPanel);
  });
}

function toContentJs() {
  return `window.SARAH_CONTENT = ${JSON.stringify(data, null, 2)};`;
}

byId("exportBtn").addEventListener("click", () => {
  const blob = new Blob([toContentJs()], { type: "text/javascript" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "content.js";
  a.click();
  URL.revokeObjectURL(a.href);
});

byId("copyBtn").addEventListener("click", async () => {
  await navigator.clipboard.writeText(toContentJs());
  byId("copyBtn").textContent = "Copied";
  setTimeout(() => (byId("copyBtn").textContent = "Copy content.js"), 1200);
});

byId("addSectionBtn").addEventListener("click", () => {
  data.sections.push({
    title: "New Section",
    tone: "other",
    icon: "Star",
    items: [],
  });
  render();
});

render();
