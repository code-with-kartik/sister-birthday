(function () {
  var audio = document.createElement("audio");
  audio.src = "media/song.mp3";
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.8;
  audio.style.display = "none";
  document.body.appendChild(audio);

  var isVideoPlaying = false;

  function tryStartMusic() {
    if (isVideoPlaying) return;
    if (audio.paused) {
      audio.play().catch(function () {});
    }
  }

  tryStartMusic();

  ["click", "touchstart", "keydown"].forEach(function (evt) {
    document.addEventListener(evt, tryStartMusic, { passive: true });
  });

  function attachVideoSync() {
    var videos = document.querySelectorAll("video");
    videos.forEach(function (vid) {
      vid.addEventListener("play", function () {
        isVideoPlaying = true;
        audio.pause();
      });
      vid.addEventListener("pause", function () {
        isVideoPlaying = false;
        tryStartMusic();
      });
      vid.addEventListener("ended", function () {
        isVideoPlaying = false;
        tryStartMusic();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachVideoSync);
  } else {
    attachVideoSync();
  }
})();
