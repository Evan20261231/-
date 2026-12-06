// Evan Personal Website
// 可直接修改這裡的互動設定；主要文字與超連結請編輯 index.html。
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      document.body.classList.add("navigating");
      setTimeout(() => document.body.classList.remove("navigating"), 400);
    });
  });
});
