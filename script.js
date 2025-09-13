const icons = document.querySelectorAll(".icons .icon");

icons.forEach((icon) => {
  let isDragging = false;
  let offsetX, offsetY;
  let startX, startY;

  startX = icon.offsetLeft;
  startY = icon.offsetTop;

  icon.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - icon.offsetLeft;
    offsetY = e.clientY - icon.offsetTop;
    icon.style.transition = "none";
    icon.style.zIndex = 999;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    icon.style.left = `${e.clientX - offsetX}px`;
    icon.style.top = `${e.clientY - offsetY}px`;
  });

  document.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      icon.style.transition = "all 0.5s ease";
      icon.style.left = `${startX}px`;
      icon.style.top = `${startY}px`;
      icon.style.zIndex = 1;
    }
  });
});
