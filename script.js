const actionButton = document.getElementById("actionButton");
const feedback = document.getElementById("feedback");

let clickCount = 0;

if (actionButton && feedback) {
  actionButton.addEventListener("click", (event) => {
    clickCount += 1;

    const rect = actionButton.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const hasPointerCoords = event.clientX !== 0 || event.clientY !== 0;
    const x = hasPointerCoords ? event.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
    const y = hasPointerCoords ? event.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;

    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    actionButton.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());

    const label = clickCount === 1 ? "1 clique registrado." : `${clickCount} cliques registrados.`;
    feedback.textContent = label;
    feedback.classList.add("is-visible");
  });
}
