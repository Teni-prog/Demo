document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("modal-overlay");
  // const openButton = document.getElementById('open-popup-btn'); // NO LONGER NEEDED
  const closeButton = document.getElementById("close-btn");

  // --- Hide Popup (using the X button) ---
  if (closeButton) {
    closeButton.addEventListener("click", () => {
      overlay.classList.add("hidden");
    });
  }

  // --- Hide Popup (by clicking the dark backdrop) ---
  overlay.addEventListener("click", (e) => {
    // Only hide if the click target is the overlay itself, not the content box
    if (e.target.id === "modal-overlay") {
      overlay.classList.add("hidden");
    }
  });
});
