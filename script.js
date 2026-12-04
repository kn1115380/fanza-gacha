let works = [];
let drawCount = 0;

const button = document.getElementById("gacha-button");
const imageArea = document.getElementById("work-image");
const titleArea = document.getElementById("work-title");
const actressArea = document.getElementById("work-actress");
const linkArea = document.getElementById("work-link");
const countArea = document.getElementById("draw-count");

button.disabled = true;
button.textContent = "作品データ読み込み中...";

fetch("works.json?v=10090")
  .then(response => {
    if (!response.ok) throw new Error("作品データを読み込めません");
    return response.json();
  })
  .then(data => {
    works = data.filter(work => work.title && work.url);
    button.disabled = false;
    button.textContent = "ガチャを回す！";
    titleArea.textContent = `${works.length}作品を準備しました！`;
    actressArea.textContent = "ガチャを回してね";
  })
  .catch(error => {
    titleArea.textContent = "作品データの読み込みに失敗しました";
    actressArea.textContent = error.message;
    button.textContent = "読み込みエラー";
  });

button.addEventListener("click", () => {
  if (works.length === 0) return;

  const work = works[Math.floor(Math.random() * works.length)];

  titleArea.textContent = work.title;
  actressArea.textContent = work.actress || "出演者情報なし";

  imageArea.replaceChildren();

  if (work.image) {
    const img = document.createElement("img");
    img.src = work.image;
    img.alt = "作品画像";
    img.loading = "lazy";
    imageArea.appendChild(img);
  } else {
    imageArea.textContent = "🎬";
  }

  linkArea.href = work.url;

  drawCount++;
  countArea.textContent = `抽選回数：${drawCount}回`;
});
