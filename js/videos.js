// Swap a video thumbnail for the YouTube player when clicked, so the page loads fast.
(function () {
    document.querySelectorAll(".video-facade").forEach(function (btn) {
        btn.addEventListener("click", function () {
            var id = btn.getAttribute("data-video");
            var frame = document.createElement("iframe");
            // youtube.com (not youtube-nocookie) and an explicit referrer policy: some browsers and
            // privacy blockers leave the player black otherwise (YouTube needs the page's origin).
            frame.src = "https://www.youtube.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&playsinline=1";
            frame.referrerPolicy = "strict-origin-when-cross-origin";
            frame.title = btn.getAttribute("aria-label").replace(/^Play: /, "");
            frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";
            frame.allowFullscreen = true;
            frame.className = "video-frame";
            btn.replaceWith(frame);
        });
    });
})();
