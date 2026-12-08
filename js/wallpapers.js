(function () {
    var files = [
        "Bliss.png",
        "Azul.png",
        "Ascent.png",
        "Autumn.png",
        "Crystal.png",
        "Follow.png",
        "Friend.png",
        "Home.png",
        "Moon_flower.png",
        "Peace.png",
        "Power.png",
        "Purple_flower.png",
        "Radiance.png",
        "Red_moon_desert.png",
        "Ripple.png",
        "Stonehenge.png",
        "Tulips.png",
        "Vortec_space.png",
        "Wind.png",
        "Windows_XP_Home_Edition.png",
        "Windows_XP_Professional.png"
    ];

    var grid = document.getElementById("wallpaper-grid");
    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lb-img");
    var lbTitle = document.getElementById("lb-title");
    var lbCounter = document.getElementById("lb-counter");
    var lbOpen = document.getElementById("lb-open");
    var curIdx = 0;
    var lastFocus = null;
    var lbClose = document.getElementById("lb-close");

    function prettyName(fn) {
        return fn.replace(/\.png$/i, "").replace(/_/g, " ");
    }

    function openLightbox(idx) {
        curIdx = (idx + files.length) % files.length;
        var fn = files[curIdx];
        var url = "adrift/img/win98/" + fn;
        lbImg.src = url;
        lbImg.alt = prettyName(fn);
        lbTitle.textContent = "C:\\WIN98\\" + fn.toUpperCase();
        lbCounter.textContent = (curIdx + 1) + " / " + files.length;
        lbOpen.href = url;
        if (!lb.classList.contains("open")) {
            lastFocus = document.activeElement;
            lb.classList.add("open");
            document.body.classList.add("lightbox-open");
            lbClose.focus();
        }
    }

    function closeLightbox() {
        lb.classList.remove("open");
        document.body.classList.remove("lightbox-open");
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    files.forEach(function (fn, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wallpaper-card";

        var img = document.createElement("img");
        img.className = "wallpaper-thumb";
        img.src = "adrift/img/win98/" + fn;
        img.alt = prettyName(fn);
        img.loading = "lazy";

        var lbl = document.createElement("div");
        lbl.className = "wallpaper-label";
        lbl.textContent = prettyName(fn);

        var sub = document.createElement("div");
        sub.className = "wallpaper-sub";
        sub.textContent = fn;

        btn.appendChild(img);
        btn.appendChild(lbl);
        btn.appendChild(sub);
        btn.addEventListener("click", function () { openLightbox(idx); });
        grid.appendChild(btn);
    });

    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    document.getElementById("lb-prev").addEventListener("click", function () { openLightbox(curIdx - 1); });
    document.getElementById("lb-next").addEventListener("click", function () { openLightbox(curIdx + 1); });
    lb.addEventListener("click", function (ev) {
        if (ev.target === lb) closeLightbox();
    });
    document.addEventListener("keydown", function (ev) {
        if (!lb.classList.contains("open")) return;
        if (ev.key === "Tab") {
            // Keep keyboard focus inside the viewer while it is open
            var f = lb.querySelectorAll("button, a[href]");
            var first = f[0], last = f[f.length - 1];
            if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
            else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
            else if (!lb.contains(document.activeElement)) { ev.preventDefault(); first.focus(); }
        }
        else if (ev.key === "Escape") closeLightbox();
        else if (ev.key === "ArrowLeft") openLightbox(curIdx - 1);
        else if (ev.key === "ArrowRight") openLightbox(curIdx + 1);
    });
})();
