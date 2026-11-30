// 案件のカテゴリ絞り込みと、問い合わせメールの件名・本文づくり
const filters = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll("[data-category]");
const result = document.querySelector("#filter-result");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let visibleCount = 0;
    filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
    cards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) visibleCount += 1;
    });
    result.textContent = `案件例を${visibleCount}件表示しています。`;
  });
});

const ADDRESS = "koguchi@writeup.co.jp";
const mailto = (subject, body) =>
  `mailto:${ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

document.querySelector("#mail").href = mailto(
  "商談リレー｜先行利用のご相談",
  "会社名：\nご担当者名：\nご提供の商材・サービス：\n商談したい企業の課題：\n"
);

document.querySelectorAll("[data-mail]").forEach((link) => {
  const topic = link.dataset.mail;
  link.href = topic === "紹介元としての参加"
    ? mailto("商談リレー｜紹介元としての参加相談", "会社名：\nご担当者名：\n取引先から相談されることが多いテーマ：\n")
    : mailto(`商談リレー｜${topic}の商談について`, `${topic}の商談について、先行利用を相談したいです。\n\n会社名：\nご提供の商材・サービス：\n商談したい企業の課題：\n`);
});
