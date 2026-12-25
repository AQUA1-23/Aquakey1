(() => {
  const button = document.getElementById("continueBtn");
  const status = document.getElementById("statusMessage");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  button?.addEventListener("click", () => {
    const destination = window.AQUA_CONFIG?.website2Url?.trim();
    if (!destination || destination.includes("YOUR-WEBSITE-2-URL")) {
      status.textContent = "Activation destination is being configured. Please try again later.";
      status.classList.add("visible", "error");
      return;
    }
    try {
      const url = new URL(destination);
      if (url.protocol !== "https:") throw new Error("HTTPS required");
      status.textContent = "Opening secure activation…";
      status.classList.add("visible");
      window.location.assign(url.href);
    } catch {
      status.textContent = "The activation link is not configured correctly. Please contact support.";
      status.classList.add("visible", "error");
    }
  });
})();
