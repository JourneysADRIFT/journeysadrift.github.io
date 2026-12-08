(function () {
    var searchInput = document.getElementById("credit-search");
    var statusEl = document.getElementById("filter-status");
    var noResultsEl = document.getElementById("no-results");
    var tabsEl = document.getElementById("filter-tabs");
    var rootEl = document.getElementById("credits-root");
    var statsEl = document.getElementById("stats-table");
    var activeCat = "all";

    function applyFilter() {
        var q = (searchInput.value || "").trim().toLowerCase();
        var sections = rootEl.querySelectorAll(".credits-section");
        var visibleCount = 0;
        var totalCount = 0;

        sections.forEach(function (sec) {
            var secCat = sec.getAttribute("data-section");
            var catMatch = (activeCat === "all" || activeCat === secCat);
            var items = sec.querySelectorAll(".credit-item");
            var secVisible = 0;

            items.forEach(function (item) {
                totalCount++;
                var textMatch = !q || item.textContent.toLowerCase().indexOf(q) !== -1;
                if (catMatch && textMatch) {
                    item.classList.remove("hidden-row");
                    secVisible++;
                    visibleCount++;
                } else {
                    item.classList.add("hidden-row");
                }
            });

            if (catMatch && (secVisible > 0 || !q)) {
                sec.classList.remove("hidden-row");
            } else {
                sec.classList.add("hidden-row");
            }
        });

        noResultsEl.style.display = (visibleCount === 0) ? "block" : "none";
        statusEl.textContent = (!q && activeCat === "all")
            ? ("SHOWING ALL " + totalCount + " ENTRIES")
            : ("MATCHES: " + visibleCount + " / " + totalCount);
    }

    function bindTabs() {
        var tabBtns = tabsEl.querySelectorAll(".dos-btn");
        tabBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                tabBtns.forEach(function (b) { b.classList.remove("active"); });
                btn.classList.add("active");
                activeCat = btn.getAttribute("data-cat");
                applyFilter();
            });
        });
    }

    function parseCreditsTxt(text) {
        var lines = text.replace(/\r\n/g, "\n").split("\n");
        var isRule = function (s) { return /^[=\-]{6,}$/.test(s.trim()); };
        var sections = [];
        var i = 0;
        while (i < lines.length) {
            var line = lines[i].trim();
            if (isRule(line) && i + 2 < lines.length && isRule(lines[i + 2].trim())) {
                var title = lines[i + 1].trim();
                i += 3;
                if (title.toUpperCase().indexOf("ADRIFT :: CREDITS") !== -1) continue;
                sections.push({ title: title, blocks: [] });
                continue;
            }
            if (!line) { i++; continue; }
            var block = [];
            while (i < lines.length && lines[i].trim() && !isRule(lines[i].trim())) {
                block.push(lines[i].trim());
                i++;
            }
            if (block.length) {
                if (!sections.length) sections.push({ title: "Credits", blocks: [] });
                sections[sections.length - 1].blocks.push(block);
            }
        }
        return sections;
    }

    function renderFromSections(sections) {
        if (!sections || !sections.length) return;
        rootEl.textContent = "";
        tabsEl.textContent = "";

        // Keep clock row in stats table, replace section stat rows
        var clockRow = statsEl.querySelector("tr");
        statsEl.textContent = "";
        if (clockRow) statsEl.appendChild(clockRow);

        function addStat(k, v) {
            var tr = document.createElement("tr");
            var td1 = document.createElement("td");
            var td2 = document.createElement("td");
            td1.textContent = k;
            td2.textContent = String(v);
            tr.appendChild(td1);
            tr.appendChild(td2);
            statsEl.appendChild(tr);
        }

        function addTab(cat, label, isActive) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = isActive ? "dos-btn active" : "dos-btn";
            btn.setAttribute("data-cat", cat);
            btn.textContent = label;
            tabsEl.appendChild(btn);
        }

        addTab("all", "[ALL]", true);

        sections.forEach(function (sec, idx0) {
            var idx = idx0 + 1;
            var low = sec.title.toLowerCase();
            var secId = "sec-" + idx;
            var secCls = "credits-section";
            var shortLbl = sec.title.toUpperCase();
            var badge = sec.blocks.length + " ENTRIES";
            var isFonts = false;

            if (low.indexOf("custom") !== -1) {
                secId = "custom";
                secCls = "credits-section section-shaders";
                shortLbl = "CUSTOM ASSETS";
                badge = sec.blocks.length + " SYSTEMS";
            } else if (low.indexOf("font") !== -1) {
                secId = "fonts";
                secCls = "credits-section section-fonts";
                shortLbl = "FONTS";
                badge = sec.blocks.length + " TYPEFACES";
                isFonts = true;
            } else if (low.indexOf("script") !== -1) {
                secId = "authors";
                shortLbl = "PAID/FREE SCRIPTS";
                badge = sec.blocks.length + " CREATORS";
            }

            addStat(shortLbl, sec.blocks.length);
            addTab(secId, "[" + idx + "] " + shortLbl, false);

            var secEl = document.createElement("section");
            secEl.className = secCls;
            secEl.id = secId;
            secEl.setAttribute("data-section", secId);

            var hdr = document.createElement("div");
            hdr.className = "section-header";
            var h2 = document.createElement("h2");
            h2.textContent = "[" + idx + "] " + sec.title.toUpperCase();
            var sp = document.createElement("span");
            sp.className = "section-badge";
            sp.textContent = badge;
            hdr.appendChild(h2);
            hdr.appendChild(sp);
            secEl.appendChild(hdr);

            if (isFonts) {
                var fg = document.createElement("div");
                fg.className = "font-grid";
                sec.blocks.forEach(function (b) {
                    var chip = document.createElement("div");
                    chip.className = "font-chip credit-item";
                    chip.textContent = b.join(" ");
                    fg.appendChild(chip);
                });
                secEl.appendChild(fg);
            } else {
                var grid = document.createElement("div");
                grid.className = "author-grid";
                sec.blocks.forEach(function (b) {
                    var card = document.createElement("div");
                    card.className = (secId === "custom") ? "author-card author-card-custom credit-item" : "author-card credit-item";
                    var nm = document.createElement("div");
                    nm.className = "author-card-name";
                    var nmSpan = document.createElement("span");
                    nmSpan.textContent = b[0];
                    nm.appendChild(nmSpan);
                    if (b.length >= 2) {
                        var itemsStr = b.slice(1).join(" ");
                        var cnt = itemsStr.split(",").filter(function (x) { return x.trim().length > 0; }).length;
                        if (cnt > 1) {
                            var pill = document.createElement("span");
                            pill.className = "count-pill";
                            pill.textContent = String(cnt);
                            nm.appendChild(pill);
                        }
                        card.appendChild(nm);
                        var it = document.createElement("div");
                        it.className = "author-card-items";
                        it.textContent = itemsStr;
                        card.appendChild(it);
                    } else {
                        card.appendChild(nm);
                    }
                    grid.appendChild(card);
                });
                secEl.appendChild(grid);
            }

            rootEl.appendChild(secEl);
        });

        activeCat = "all";
        bindTabs();
        applyFilter();
    }

    searchInput.addEventListener("input", applyFilter);
    bindTabs();
    applyFilter();

    // Quietly live-sync with adrift/credits.txt on GitHub Pages
    if (window.fetch && window.location.protocol !== "file:") {
        fetch("adrift/credits.txt", { cache: "no-cache" })
            .then(function (res) { return res.ok ? res.text() : null; })
            .then(function (txt) {
                if (txt) renderFromSections(parseCreditsTxt(txt));
            })
            .catch(function () {});
    }
})();
