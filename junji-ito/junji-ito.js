// ====== VIDEO FACADE: KLIK UNTUK MEMUTAR TRAILER ======
// Kotak video awalnya cuma tampilan (facade). Begitu diklik,
// isinya diganti jadi iframe YouTube yang langsung autoplay.
const videoFacade = document.getElementById("videoFacade");

function playVideo() {
  if (!videoFacade) return;

  const iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube-nocookie.com/embed/2ivmweJQaco?autoplay=1&rel=0";
  iframe.title = "OFFICIAL TRAILER: Uzumaki | adult swim";
  iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
  iframe.allowFullscreen = true;

  videoFacade.innerHTML = "";
  videoFacade.appendChild(iframe);
  videoFacade.removeEventListener("click", playVideo);
  videoFacade.style.cursor = "default";
}

if (videoFacade) {
  videoFacade.addEventListener("click", playVideo);
  videoFacade.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      playVideo();
    }
  });
}
