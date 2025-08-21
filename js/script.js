document.addEventListener("DOMContentLoaded", () => {
  const balloonContainer = document.getElementById("balloons");

  function createBalloon() {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");

    // Random color
    balloon.style.backgroundColor =
      `hsl(${Math.random() * 360}, 70%, 60%)`;

    // Random horizontal position
    balloon.style.left = Math.random() * window.innerWidth + "px";

    // Random speed
    balloon.style.animationDuration = (5 + Math.random() * 3) + "s";

    balloonContainer.appendChild(balloon);

    // Remove balloon after animation
    setTimeout(() => balloon.remove(), 8000);
  }

  // Create balloons continuously
  setInterval(createBalloon, 500);
});
