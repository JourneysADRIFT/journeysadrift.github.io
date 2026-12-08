// Quietly keep the supporters grid synced with adrift/about when served on GitHub Pages
(function () {
    if (!window.fetch || window.location.protocol === "file:") return;
    fetch("adrift/about", { cache: "no-cache" })
        .then(function (r) { return r.ok ? r.text() : null; })
        .then(function (txt) {
            if (!txt) return;
            var lines = txt.replace(/\r\n/g, "\n").split("\n").map(function (s) { return s.trim(); });
            var subs = [];
            var inSubs = false;
            for (var i = 0; i < lines.length; i++) {
                if (/^current subs/i.test(lines[i])) { inSubs = true; continue; }
                if (inSubs && lines[i]) subs.push(lines[i]);
            }
            if (!subs.length) return;
            var grid = document.getElementById("supporter-grid");
            var cnt = document.getElementById("supporter-count");
            if (!grid) return;
            grid.textContent = "";
            subs.forEach(function (name) {
                var card = document.createElement("div");
                card.className = "supporter-card";
                var star = document.createElement("div");
                star.className = "supporter-star";
                star.textContent = "\u2605 \u2605 \u2605";
                var nm = document.createElement("div");
                nm.className = "supporter-name";
                nm.textContent = name;
                var role = document.createElement("div");
                role.className = "supporter-role";
                role.textContent = "AWOKEN MIND";
                card.appendChild(star);
                card.appendChild(nm);
                card.appendChild(role);
                grid.appendChild(card);
            });
            if (cnt) cnt.textContent = String(subs.length);
        })
        .catch(function () {});
})();
