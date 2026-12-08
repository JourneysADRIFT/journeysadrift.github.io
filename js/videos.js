// Click-to-play YouTube embeds. The thumbnail stays up (with a LOADING sign) until the
// player has loaded, and hovering a video warms up the connections to YouTube first.
(function () {
    var warmed = false;
    function warmUp() {
        if (warmed) return;
        warmed = true;
        ["https://www.youtube.com", "https://www.google.com", "https://i.ytimg.com",
         "https://googleads.g.doubleclick.net", "https://static.doubleclick.net"].forEach(function (url) {
            var link = document.createElement("link");
            link.rel = "preconnect";
            link.href = url;
            link.crossOrigin = "";
            document.head.appendChild(link);
        });
    }

    document.querySelectorAll(".video-facade").forEach(function (btn) {
        btn.addEventListener("pointerenter", warmUp, { once: true });
        btn.addEventListener("focus", warmUp, { once: true });
        btn.addEventListener("click", function () {
            if (btn.classList.contains("is-loading")) return;
            warmUp();
            var id = btn.getAttribute("data-video");
            var wrap = document.createElement("div");
            wrap.className = "video-wrap";

            var frame = document.createElement("iframe");
            // youtube.com (not youtube-nocookie) with an explicit referrer policy: some browsers
            // and privacy blockers leave the player black otherwise.
            frame.src = "https://www.youtube.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&playsinline=1";
            frame.referrerPolicy = "strict-origin-when-cross-origin";
            frame.title = btn.getAttribute("aria-label").replace(/^Play: /, "");
            frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";
            frame.allowFullscreen = true;
            frame.className = "video-frame";

            btn.classList.add("is-loading");
            btn.setAttribute("aria-busy", "true");
            btn.parentNode.insertBefore(wrap, btn);
            wrap.appendChild(btn);
            wrap.appendChild(frame);

            frame.addEventListener("load", function () {
                // Give the player a moment to paint before the thumbnail goes away.
                setTimeout(function () {
                    frame.classList.add("is-ready");
                    btn.remove();
                }, 400);
            });
        });
    });
})();
