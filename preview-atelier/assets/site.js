// Add approved recordings here. Use a new filename when replacing a cached MP3.
// {file:"name.mp3", en:"Title", fa:"عنوان", transcript:"Approved transcript"}
const samples = [
];

const menu = document.querySelector("nav details");
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
for (const type of ["click", "focusin"]) {
  document.addEventListener(type, event => {
    if (!menu.contains(event.target) || (type === "click" && event.target.closest("a"))) menu.open = false;
  });
}
const language = document.querySelector(".lang");
if (location.protocol === "file:") language.href += "index.html";
function keepSection() {
  language.hash = ["#top","#voice","#work","#about","#contact"].includes(location.hash) ? location.hash : "";
}
keepSection();
window.addEventListener("hashchange", keepSection);

const list = document.querySelector("#samples");
const folder = new URL("audio/", document.currentScript.src);
for (const sample of samples) {
  const title = sample[document.documentElement.lang] || sample.en;
  if (!title || !/^[a-z0-9_-]+\.mp3$/i.test(sample.file)) continue;
  const item = document.createElement("article");
  item.hidden = true;
  const heading = document.createElement("h3");
  heading.textContent = title;
  const player = document.createElement("audio");
  player.controls = true;
  player.preload = "metadata";
  player.setAttribute("aria-label", title);
  player.addEventListener("loadedmetadata", () => { item.hidden = false; });
  player.addEventListener("error", () => item.remove());
  player.addEventListener("play", () => {
    for (const other of list.querySelectorAll("audio")) if (other !== player) other.pause();
  });
  item.append(heading, player);
  if (sample.transcript) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = document.documentElement.lang === "fa" ? "متن نمونه" : "Transcript";
    const text = document.createElement("p");
    text.dir = "auto";
    text.textContent = sample.transcript;
    details.append(summary, text);
    item.append(details);
  }
  list.append(item);
  player.src = new URL(sample.file, folder).href;
}


