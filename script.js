const toggleButton = document.querySelector(".toggle-button");

if (toggleButton) {
  toggleButton.addEventListener("click", function () {
    const isPressed = this.classList.toggle("active");
    document.body.classList.toggle("dark-mode", isPressed);
    this.setAttribute("aria-pressed", String(isPressed));
  });
}
