const filters = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll("[data-category]");
const result = document.querySelector("#filter-result");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let visibleCount = 0;
    filters.forEach((filter) => {
      filter.setAttribute("aria-pressed", String(filter === button));
    });
    cards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) visibleCount += 1;
    });
    result.textContent = `掲載例を${visibleCount}件表示しています。`;
  });
});

const inquiry = document.querySelector("#mail");
const subject = "商談リレー｜先行利用のご相談";
const body = "会社名：\nご担当者名：\nご提供の商材・サービス：\n商談したい企業の課題：\n";
inquiry.href += "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
