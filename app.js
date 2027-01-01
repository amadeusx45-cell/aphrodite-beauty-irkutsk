const socials = {
  max: "https://max.ru/u/f9LHodD0cOIVUhOx3SISZyyuvks3QwiF8T-7z5WqWJj9S8tVBPl6QtCOv24",
  telegram: "https://t.me/+hoX94m_xZUI5ODFi",
  vk: "https://vk.ru/?u=2&to=L2Fmb2RpMXRh"
};
document.querySelectorAll("[data-social]").forEach(a => a.href = socials[a.dataset.social]);

// Prices and durations transcribed from the supplied screenshots.
const categories = {
  looks: {label:"Образы"},
  makeup: {label:"Макияж"},
  lashes: {label:"Ресницы"},
  courses: {label:"Обучение"}
};
const serviceImages = Array.from({length: 34}, (_, i) => `services/${String(i).padStart(2, "0")}.jpg`);
const services = [
  ["Образ (макияж + причёска)",5500,"1 ч 30 мин","looks"],
  ["Макияж",3000,"1 ч 30 мин","makeup"],
  ["Классическое наращивание ресниц",2300,"1 ч 30 мин","lashes"],
  ["Свадебный образ",7000,"2 ч","looks"],
  ["Сценический образ",7000,"2 ч","looks",true],
  ["Пробный свадебный образ",5000,"2 ч","looks"],
  ["Образ для подруг",9000,"1 ч 30 мин","looks"],
  ["Детский образ",4000,"1 ч 30 мин","looks"],
  ["Образ для мамы и дочки",8000,"1 ч 30 мин","looks"],
  ["Консультация",0,"20 мин","looks"],
  ["Доплата за раннюю запись (с 6:00 до 10:00)",500,"5 мин","looks",true],
  ["Выезд",1000,"1 ч","looks",true],
  ["Доплата за длину волос или сложность макияжа",500,"20 мин","looks",true],
  ["Свадебный макияж",4000,"2 ч","makeup"],
  ["Офлайн-сопровождение в магазине",5000,"1 ч","makeup"],
  ["Детский макияж",2000,"1 ч 30 мин","makeup"],
  ["Сценический макияж, грим",3500,"2 ч 15 мин","makeup",true],
  ["Стразы",250,"5 мин","makeup"],
  ["Пробный свадебный макияж",3000,"2 ч","makeup"],
  ["Цветные ресницы",500,"30 мин","lashes"],
  ["Наращивание ресниц 1,5D",2500,"1 ч 40 мин","lashes"],
  ["Наращивание ресниц 2D",2700,"2 ч","lashes"],
  ["Наращивание ресниц 2,5D",2800,"2 ч","lashes"],
  ["Наращивание ресниц 3D",2900,"2 ч","lashes"],
  ["Наращивание ресниц 3,5D",3000,"2 ч 15 мин","lashes"],
  ["Наращивание ресниц 4D",3100,"2 ч 30 мин","lashes"],
  ["Лучи",300,"30 мин","lashes"],
  ["Загущение ресниц",400,"30 мин","lashes"],
  ["Наращивание, эффект «трендовый»",3400,"3 ч","lashes"],
  ["Наращивание, эффект «омбре»",4300,"3 ч","lashes"],
  ["Наращивание нижних ресниц",1300,"30 мин","lashes"],
  ["Наращивание, эффект «стрелка»",3800,"3 ч","lashes"],
  ["Курс «Макияж для себя», 1 занятие",6000,"4 ч","courses"],
  ["Курс «Макияж для себя», 2 занятия",10000,"4 ч","courses"]
];
const price = s => s[1] === 0 ? "Бесплатно" : (s[4] ? "от " : "") + s[1].toLocaleString("ru-RU") + " ₽";
const grid = document.querySelector("#service-grid");
const more = document.querySelector("#more-services");
let filter = "all";
let expanded = false;
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
function render() {
  const ids = filter === "all" ? services.map((_,i) => i) : services.map((_,i) => i).filter(i => services[i][3] === filter);
  const shown = filter === "all" && !expanded ? ids.slice(0,3) : ids;
  grid.innerHTML = shown.map(i => {
    const s = services[i], c = categories[s[3]];
    return `<article class="service-card">
      <div class="card-image" style="--photo:url('assets/${serviceImages[i]}')"><img src="assets/${serviceImages[i]}" alt="" loading="${i < 3 ? "eager" : "lazy"}" decoding="async"><span class="card-tag">${c.label}</span></div>
      <div class="card-body"><h3>${s[0]}</h3><div class="card-meta"><strong>${price(s)}</strong><span>${s[2]}</span></div>
      <button class="card-action" data-service="${i}">Записаться ${arrow}</button></div></article>`;
  }).join("");
  more.hidden = filter !== "all";
  more.innerHTML = expanded ? `Свернуть каталог ${arrow}` : `Все услуги и цены ${arrow}`;
  document.querySelector(".more-wrap").hidden = filter !== "all";
  document.querySelectorAll("[data-filter]").forEach(b => {
    b.classList.toggle("active", b.dataset.filter === filter);
    b.setAttribute("aria-pressed", String(b.dataset.filter === filter));
  });
}
document.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", () => {
  filter = b.dataset.filter;
  expanded = false;
  render();
}));
more.addEventListener("click", () => {
  expanded = !expanded;
  render();
  if (!expanded) document.querySelector("#services").scrollIntoView({behavior:"smooth"});
});

const dialog = document.querySelector("#booking");
const select = document.querySelector("#booking-service");
const status = document.querySelector("#booking-status");
select.innerHTML = '<option value="">Помогите выбрать услугу</option>' + services.map((s,i) => `<option value="${i}">${s[0]} · ${price(s)}</option>`).join("");
function openBooking(id = "", master = "") {
  select.value = String(id);
  document.querySelector("#booking-master").value = master;
  status.textContent = "";
  dialog.showModal();
}
document.addEventListener("click", e => {
  const book = e.target.closest("[data-book]");
  const service = e.target.closest("[data-service]");
  const master = e.target.closest("[data-master]");
  if (book) { closeMenu(); openBooking(); }
  if (service) openBooking(service.dataset.service);
  if (master) openBooking("", master.dataset.master);
});
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
document.querySelectorAll("[data-book-via]").forEach(b => b.addEventListener("click", async () => {
  const s = select.value === "" ? null : services[Number(select.value)];
  const date = document.querySelector("#booking-date").value;
  const master = document.querySelector("#booking-master").value;
  const formatted = date ? date.split("-").reverse().join(".") : "";
  const message = "Здравствуйте! Хочу записаться в «Афродита»." + (s ? "\nУслуга: " + s[0] : "") + (master ? "\nМастер: " + master : "") + (formatted ? "\nЖелаемая дата: " + formatted : "");
  const destination = socials[b.dataset.bookVia];
  // Open immediately from the click to avoid popup blocking.
  window.open(destination, "_blank", "noopener,noreferrer");
  try {
    await navigator.clipboard.writeText(message);
    status.textContent = "Текст скопирован. Вставьте его в сообщение салону.";
  } catch {
    status.textContent = "Скопируйте текст и отправьте его салону. " + message;
  }
}));

const toggle = document.querySelector(".menu-toggle");
const mobile = document.querySelector("#mobile-nav");
function closeMenu() {
  mobile.hidden = true;
  toggle.setAttribute("aria-expanded","false");
  toggle.setAttribute("aria-label","Открыть меню");
}
toggle.addEventListener("click", () => {
  if (!mobile.hidden) closeMenu();
  else {
    mobile.hidden = false;
    toggle.setAttribute("aria-expanded","true");
    toggle.setAttribute("aria-label","Закрыть меню");
  }
});
mobile.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

const viewer = document.querySelector("#work-viewer");
let work = 1;
function showWork(n) {
  work = (n-1+5)%5+1;
  document.querySelector("#viewer-image").src = `assets/work-${work}.png`;
  document.querySelector("#viewer-image").alt = `Пример наращивания ресниц ${work}`;
  document.querySelector("#work-count").textContent = `${work} / 5`;
}
document.querySelectorAll("[data-work]").forEach(b => b.addEventListener("click", () => {
  showWork(Number(b.dataset.work)); viewer.showModal();
}));
viewer.querySelector(".close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
document.querySelector("#prev-work").addEventListener("click", () => showWork(work-1));
document.querySelector("#next-work").addEventListener("click", () => showWork(work+1));
viewer.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") showWork(work-1);
  if (e.key === "ArrowRight") showWork(work+1);
});

const reviewForm = document.querySelector("#review-form");
const reviewStatus = document.querySelector("#review-status");
const reviewList = document.querySelector("#review-list");
const staticReviews = window.APHRODITE_STATIC === true || location.hostname.endsWith(".github.io");
const reviewStorageKey = "aphrodite-local-reviews-v1";
function readLocalReviews() {
  try { return JSON.parse(localStorage.getItem(reviewStorageKey) || "[]"); }
  catch { return []; }
}
function displayReviews(reviews) {
  reviewList.replaceChildren();
  reviews.forEach(r => {
    const article = document.createElement("article");
    article.className = "posted-review";
    const heading = document.createElement("h3");
    heading.textContent = r.name;
    const rating = document.createElement("div");
    rating.className = "stars";
    rating.textContent = "★".repeat(r.rating) + "☆".repeat(5-r.rating);
    const comment = document.createElement("p");
    comment.textContent = r.comment;
    const date = document.createElement("small");
    date.textContent = new Date(r.created).toLocaleDateString("ru-RU");
    article.append(heading, rating, comment, date);
    reviewList.append(article);
  });
}
async function loadReviews() {
  if (staticReviews) {
    displayReviews(readLocalReviews());
    return;
  }
  const response = await fetch("/api/reviews");
  if (!response.ok) throw Error("reviews");
  displayReviews(await response.json());
}
loadReviews().catch(() => {
  reviewStatus.textContent = "Для публикации отзывов запустите сайт через server.py.";
});
if (staticReviews) {
  reviewStatus.textContent = "На этой версии отзыв сохраняется только в вашем браузере.";
}
reviewForm.addEventListener("submit", async e => {
  e.preventDefault();
  const button = reviewForm.querySelector("button[type=submit]");
  button.disabled = true;
  try {
    const data = Object.fromEntries(new FormData(reviewForm));
    if (staticReviews) {
      const reviews = readLocalReviews();
      reviews.unshift({name:data.name, rating:Number(data.rating), comment:data.comment, created:new Date().toISOString()});
      localStorage.setItem(reviewStorageKey, JSON.stringify(reviews.slice(0, 200)));
      reviewForm.reset();
      displayReviews(reviews.slice(0, 200));
      reviewStatus.textContent = "Отзыв сохранён в этом браузере.";
      return;
    }
    const response = await fetch("/api/reviews", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
    if (!response.ok) throw Error("submit");
    reviewForm.reset();
    reviewStatus.textContent = "Отзыв опубликован. Спасибо!";
    await loadReviews();
  } catch {
    reviewStatus.textContent = "Не удалось опубликовать отзыв. Проверьте соединение с сервером.";
  } finally { button.disabled = false; }
});

// Locally cached OpenStreetMap tiles at zoom 16, centered on the hotel.
const map = document.querySelector("#map-tiles");
const centerX = 51750.35676444444, centerY = 21563.7625019839;
for (let y=21562; y<=21564; y++) {
  for (let x=51748; x<=51752; x++) {
    const img = document.createElement("img");
    img.src = `assets/map-${x}-${y}.png`;
    img.alt = "";
    img.decoding = "async";
    img.style.left = (x-centerX)*256 + "px";
    img.style.top = (y-centerY)*256 + "px";
    map.append(img);
  }
}
render();
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("shown");
      observer.unobserve(entry.target);
    }
  }), {threshold:0.08});
  document.querySelectorAll(".about, .contacts").forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
  });
}
