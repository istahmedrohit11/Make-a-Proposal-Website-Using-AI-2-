// ==============================
// ELEMENTS
// ==============================
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const popupOverlay = document.getElementById("popupOverlay");
const closePopup = document.getElementById("closePopup");
const buttonGroup = document.querySelector(".button-group");

// ==============================
// YES BUTTON -> SHOW POPUP
// ==============================
yesBtn.addEventListener("click", () => {
  popupOverlay.classList.add("active");
});

closePopup.addEventListener("click", () => {
  popupOverlay.classList.remove("active");
});

popupOverlay.addEventListener("click", (e) => {
  if (e.target === popupOverlay) {
    popupOverlay.classList.remove("active");
  }
});

// ==============================
// NO BUTTON POSITION STATE
// ==============================
let posX = 0;
let posY = 0;

// Move button away from a given point
function moveNoButtonAway(pointerX, pointerY) {
  const groupRect = buttonGroup.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const btnCenterX = btnRect.left + btnRect.width / 2;
  const btnCenterY = btnRect.top + btnRect.height / 2;

  let dx = btnCenterX - pointerX;
  let dy = btnCenterY - pointerY;

  let distance = Math.sqrt(dx * dx + dy * dy);

  // avoid division by zero
  if (distance < 1) distance = 1;

  // normalize direction
  dx /= distance;
  dy /= distance;

  // faster movement
  const speed = window.innerWidth <= 768 ? 90 : 65;

  posX += dx * speed;
  posY += dy * speed;

  // keep movement within a reasonable area
  const maxX = groupRect.width / 2;
  const maxY = 80;

  posX = Math.max(-maxX, Math.min(maxX, posX));
  posY = Math.max(-maxY, Math.min(maxY, posY));

  noBtn.style.transform = `translate(${posX}px, ${posY}px)`;
}

// ==============================
// DESKTOP: MOUSE MOVE
// ==============================
document.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();

  const btnCenterX = rect.left + rect.width / 2;
  const btnCenterY = rect.top + rect.height / 2;

  const distanceX = e.clientX - btnCenterX;
  const distanceY = e.clientY - btnCenterY;
  const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

  if (distance < 160) {
    moveNoButtonAway(e.clientX, e.clientY);
  }
});

// Extra desktop safety
noBtn.addEventListener("mouseenter", (e) => {
  moveNoButtonAway(e.clientX, e.clientY);
});

// ==============================
// MOBILE: TOUCH SUPPORT
// ==============================

// When finger moves near the button
document.addEventListener(
  "touchmove",
  (e) => {
    const touch = e.touches[0];
    if (!touch) return;

    const rect = noBtn.getBoundingClientRect();

    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const distanceX = touch.clientX - btnCenterX;
    const distanceY = touch.clientY - btnCenterY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < 170) {
      moveNoButtonAway(touch.clientX, touch.clientY);
    }
  },
  { passive: true }
);

// When user tries to tap the No button directly
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();

  const touch = e.touches[0];
  if (!touch) return;

  moveNoButtonAway(touch.clientX, touch.clientY);
});

// ==============================
// RESET ON RESIZE
// ==============================
window.addEventListener("resize", () => {
  posX = 0;
  posY = 0;
  noBtn.style.transform = "translate(0, 0)";
});