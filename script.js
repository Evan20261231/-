// Evan Personal Website
// 可直接修改這裡的互動設定；主要文字與超連結請編輯 index.html。
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      document.body.classList.add("navigating");
      setTimeout(() => document.body.classList.remove("navigating"), 400);
    });
  });

  // hero1.jpg is stored in the repository root, not in an assets/ directory.
  const galleryImage = document.querySelector('.gallery img[src="assets/hero1.jpg"]');
  if (galleryImage) galleryImage.src = "hero1.jpg";
});
