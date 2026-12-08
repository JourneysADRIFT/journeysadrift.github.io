// Quietly sync creator message from adrift/about when served on GitHub Pages
(function () {
    if (!window.fetch || window.location.protocol === "file:") return;
    fetch("adrift/about", { cache: "no-cache" })
        .then(function (r) { return r.ok ? r.text() : null; })
        .then(function (txt) {
            if (!txt) return;
            var box = document.getElementById("live-about-message");
            if (!box) return;
            var lines = txt.replace(/\r\n/g, "\n").split("\n").map(function (s) { return s.trim(); });
            var storyLines = [];
            for (var i = 0; i < lines.length; i++) {
                if (/^current subs/i.test(lines[i])) break;
                if (/patreon\.com/i.test(lines[i])) continue;
                if (lines[i]) storyLines.push(lines[i]);
            }
            if (!storyLines.length) return;
            box.textContent = "";
            storyLines.forEach(function (ln, idx) {
                var p = document.createElement("p");
                if (idx === 0) {
                    var strong = document.createElement("strong");
                    strong.textContent = ln;
                    p.appendChild(strong);
                } else if (ln.toLowerCase() === "cheeseburger") {
                    p.className = "prompt-line";
                    var em = document.createElement("em");
                    em.textContent = "> " + ln;
                    p.appendChild(em);
                } else {
                    p.textContent = ln;
                }
                box.appendChild(p);
            });
        })
        .catch(function () {});
})();
