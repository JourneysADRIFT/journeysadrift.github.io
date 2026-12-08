// Swap a video thumbnail for the YouTube player when clicked, so the page loads fast.
(function () {
    document.querySelectorAll(".video-facade").forEach(function (btn) {
        btn.addEventListener("click", function () {
            var id = btn.getAttribute("data-video");
            var frame = document.createElement("iframe");
            frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1";
            frame.title = btn.getAttribute("aria-label").replace(/^Play: /, "");
            frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
            frame.allowFullscreen = true;
            frame.className = "video-frame";
            btn.replaceWith(frame);
        });
    });
})();
