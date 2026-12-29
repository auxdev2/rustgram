
const ICONS = {
  home: '<path d="M3 10.4 12 3l9 7.4V21a1 1 0 0 1-1 1h-5v-6.5H9V22H4a1 1 0 0 1-1-1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m16.6 16.6 4.4 4.4"/>',
  explore: '<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.2 5-5 2.2 2.2-5z"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  heart: '<path d="M12 21s-7.2-4.4-9.4-8.3C1 9.6 2.3 5.9 5.7 5c2-.6 4 .3 5.2 2 1.2-1.7 3.2-2.6 5.2-2 3.4.9 4.7 4.6 3.1 7.7C19.2 16.6 12 21 12 21z"/>',
  create: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8v8M8 12h8"/>',
  profile: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3.2"/><path d="M6.4 19.2c1.2-2.5 3.2-3.7 5.6-3.7s4.4 1.2 5.6 3.7"/>',
  comment: '<path d="M21 11.6a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-3.5-.7L3 21l1.8-4.6A8.4 8.4 0 1 1 21 11.6z"/>',
  bookmark: '<path d="M6.5 3.5h11a1 1 0 0 1 1 1v16.5l-6.5-4.2-6.5 4.2V4.5a1 1 0 0 1 1-1z"/>',
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
}

const stories = [
  { name: "your story", initial: "+", seen: false, add: true },
  { name: "amine", initial: "A", colour: "#1a73e8", seen: false },
  { name: "salma", initial: "S", colour: "#e8710a", seen: false },
  { name: "yassine", initial: "Y", colour: "#0f9d58", seen: true },
  { name: "nada", initial: "N", colour: "#a142f4", seen: false },
];

const posts = [
  {
    user: "amine_dev",
    initial: "A",
    colour: "#1a73e8",
    place: "Wrocław, Poland",
    gradient: "linear-gradient(160deg, #ff8a00, #e52e71)",
    likes: 1284,
    caption: "sunset from the balcony, no filter needed",
    tags: "#wroclaw #goldenhour",
    comments: 42,
    when: "2 hours ago",
    liked: false,
  },
  {
    user: "arch.daily",
    initial: "R",
    colour: "#0f9d58",
    place: "Arch Linux",
    gradient: "linear-gradient(160deg, #00c6ff, #0072ff)",
    likes: 873,
    caption: "clean install, niri on wayland, nothing broke today",
    tags: "#archlinux #wayland",
    comments: 61,
    when: "5 hours ago",
    liked: true,
  },
  {
    user: "salma.codes",
    initial: "S",
    colour: "#e8710a",
    place: "Casablanca",
    gradient: "linear-gradient(160deg, #43e97b, #38f9d7)",
    likes: 2410,
    caption: "shipped the first version of my rust cli tonight",
    tags: "#rustlang #buildinpublic",
    comments: 118,
    when: "8 hours ago",
    liked: false,
  },
  {
    user: "rustlang",
    initial: "R",
    colour: "#d93025",
    place: "Rust",
    gradient: "linear-gradient(160deg, #a18cd1, #fbc2eb)",
    likes: 9821,
    caption: "zero cost abstractions, still magic",
    tags: "#rustlang",
    comments: 402,
    when: "1 day ago",
    liked: false,
  },
];

const suggestions = [
  { name: "ferris_fan", why: "Followed by amine_dev", initial: "F", colour: "#a142f4" },
  { name: "linux.mint", why: "Suggested for you", initial: "L", colour: "#0f9d58" },
  { name: "gnome.daily", why: "Followed by salma.codes", initial: "G", colour: "#1a73e8" },
  { name: "kde.plasma", why: "Suggested for you", initial: "K", colour: "#e8710a" },
];

function storyHtml(story) {
  if (story.add) {
    return `<div class="story">
      <div class="story-ring seen"><div class="story-img" style="background:#121212;color:#f5f5f5;font-size:22px">+</div></div>
      <div class="story-name">your story</div>
    </div>`;
  }
  const ring = story.seen ? "story-ring seen" : "story-ring";
  return `<div class="story">
    <div class="${ring}"><div class="story-img" style="background:${story.colour}">${story.initial}</div></div>
    <div class="story-name">${story.name}</div>
  </div>`;
}

function postHtml(post, index) {
  return `<article class="post" data-index="${index}">
    <header class="post-head">
      <div class="avatar" style="background:${post.colour}">${post.initial}</div>
      <div>
        <div class="post-user">${post.user}</div>
        <div class="post-meta">${post.place}</div>
      </div>
      <div class="more">···</div>
    </header>
    <div class="post-image" style="background:${post.gradient}"></div>
    <div class="post-actions">
      <span class="action heart ${post.liked ? "liked" : ""}" data-index="${index}">${icon("heart")}</span>
      <span class="action">${icon("comment")}</span>
      <span class="action">${icon("send")}</span>
      <span class="action spacer">${icon("bookmark")}</span>
    </div>
    <div class="likes"><span class="count">${post.likes.toLocaleString("en-US")}</span> likes</div>
    <div class="caption"><span class="user">${post.user}</span>${post.caption} <span class="tags">${post.tags}</span></div>
    <div class="comments">View all ${post.comments} comments</div>
    <div class="when">${post.when}</div>
  </article>`;
}

function suggestionHtml(person) {
  return `<div class="suggestion">
    <div class="avatar" style="background:${person.colour}">${person.initial}</div>
    <div>
      <div class="who">${person.name}</div>
      <div class="why">${person.why}</div>
    </div>
    <button class="link">Follow</button>
  </div>`;
}

function render() {
  document.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icon(node.dataset.icon);
  });
  document.getElementById("stories").innerHTML = stories.map(storyHtml).join("");
  document.getElementById("posts").innerHTML = posts.map(postHtml).join("");
  document.getElementById("suggestions").innerHTML = suggestions.map(suggestionHtml).join("");

  document.querySelectorAll(".heart").forEach((heart) => {
    heart.addEventListener("click", () => {
      const index = Number(heart.dataset.index);
      const post = posts[index];
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      heart.classList.toggle("liked", post.liked);
      const card = heart.closest(".post");
      card.querySelector(".count").textContent = post.likes.toLocaleString("en-US");
    });
  });
}

render();
