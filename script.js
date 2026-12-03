const btn = document.getElementById("btn-test");
const msg = document.getElementById("message");

btn.addEventListener("click", () => {
  const now = new Date().toLocaleTimeString("vi-VN");
  msg.textContent = `JavaScript hoạt động tốt! (Lúc ${now})`;
});
