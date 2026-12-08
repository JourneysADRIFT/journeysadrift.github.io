(function () {
    var userInput = document.getElementById("oracle-user");
    var triggerBtn = document.getElementById("oracle-trigger");
    var clearBtn = document.getElementById("clear-log-btn");
    var channelBtns = document.querySelectorAll("#oracle-channels .dos-btn");
    var metaEl = document.getElementById("oracle-meta");
    var outputEl = document.getElementById("oracle-output");
    var logEl = document.getElementById("oracle-log");
    var corpusCntEl = document.getElementById("oracle-corpus-cnt");
    var activeCh = "all";

    var TEMPLE_WORDS = [
        "CHEESEBURGER", "STARGATE", "FRACTAL", "COSMIC", "PHOTON", "TEMPLE", "ORBIT",
        "NEBULA", "VORTEX", "KERNEL", "AURORA", "SYNTH", "SIGNAL", "QUASAR", "ASTRAL",
        "PIXEL", "HORIZON", "LASER", "PRISM", "ZERO-G", "DRIFT", "SKYBOX", "SHADER",
        "BINARY", "COMET", "BEACON", "SANCTUARY", "ECHO", "ECLIPSE", "PORTAL", "LATTICE",
        "RESONANCE", "GALAXY", "WAVEFORM", "CANINE", "MONOLITH", "STARLIGHT", "TERMINAL"
    ];

    // Built-in fallback lines so the terminal works even offline / via file://
    var pools = {
        social: [
            "~[only:stranger][mood:neutral][pose:sit] Greetings, {user}. Welcome to ADRIFT. Did the illuminati send you, or are you just here for the trippy shaders?~",
            "~[only:acquaintance][bark][mood:happy][pose:bow] Welcome back to the space station, {user}! Ready to stare at the fractals until our brains melt?~",
            "~[only:friend][mood:curious][pose:sit] Listen closely, {user}. Because you are my {tier}, you should know that squirrels secretly control the VRChat servers.~",
            "~[only:bestfriend][mood:affectionate][pose:bow] If the simulation collapses today, {user}, I am glad I spent my runtime with my {tier}. Now scratch my belly!~"
        ],
        laser: [
            "~That red dot is clearly connected to the secret meaning of the ceiling.~",
            "~The dot is not food, but I respect its authority.~",
            "~I know a trap when I see one, and this is a very shiny trap.~",
            "~I would explain my strategy, but the strategy is pouncing.~",
            "~Every time I corner it, the universe rearranges itself.~"
        ],
        toys: [
            "~[bark][mood:happy][pose:bow] Throw the {toy} into the void, {user}!!~",
            "~[mood:happy][pose:hop] Zero-G zoomies activated! Launch that {toy} into orbit, {user}!~",
            "~[mood:curious][pose:sniff] This {toy} smells like cosmic dust and cover-ups. My favorite! Throw it, {user}!~"
        ],
        wander: [
            "~There's a strange comfort in patterns, even bad ones, because at least a pattern means something is there.~",
            "~Some nights I sit there staring at the TV like it's going to admit something if I keep watching long enough.~",
            "~Until then, it's just me, the static, and the feeling that I'm one more unanswered question away from losing my mind.~"
        ]
    };

    function parseTildeLines(text) {
        var out = [];
        var re = /~([^~]+)~/g;
        var m;
        while ((m = re.exec(text)) !== null) {
            var s = m[1].trim();
            if (s) out.push("~" + s + "~");
        }
        return out;
    }

    function updateCorpusCount() {
        var total = pools.social.length + pools.laser.length + pools.toys.length + pools.wander.length;
        if (corpusCntEl) corpusCntEl.textContent = total + " LINES";
    }

    function parseUtterance(raw, channel) {
        var text = raw.replace(/^~|~$/g, "").trim();
        var tags = {};
        var tagRe = /^\[([^\]]+)\]\s*/;
        var m;
        while ((m = tagRe.exec(text)) !== null) {
            var parts = m[1].split(":");
            if (parts.length === 2) {
                tags[parts[0].toLowerCase()] = parts[1].toUpperCase();
            } else {
                tags["fx"] = m[1].toUpperCase();
            }
            text = text.slice(m[0].length);
        }

        var user = (userInput.value || "").trim() || "Traveler";
        var tierMap = { STRANGER: "stranger", ACQUAINTANCE: "acquaintance", FRIEND: "friend", BESTFRIEND: "best friend" };
        var tier = tierMap[tags.only] || "co-pilot";
        var toys = ["Glowing Orb", "Cosmic Tennis Ball", "Quantum Cube", "Gravity Sphere"];
        var targets = ["the Stargate", "the Black Hole", "the Disco Ball", "the Pyramid"];
        var toy = toys[Math.floor(Math.random() * toys.length)];
        var target = targets[Math.floor(Math.random() * targets.length)];
        var players = String(4 + Math.floor(Math.random() * 19));

        text = text
            .replace(/\{user\}/gi, user)
            .replace(/\{tier\}/gi, tier)
            .replace(/\{toy\}/gi, toy)
            .replace(/\{target\}/gi, target)
            .replace(/\{players\}/gi, players)
            .replace(/\{owner\}/gi, "JourneysADRIFT");

        return { channel: channel, tags: tags, text: text };
    }

    function generateTempleWords() {
        var picked = [];
        for (var i = 0; i < 12; i++) {
            picked.push(TEMPLE_WORDS[Math.floor(Math.random() * TEMPLE_WORDS.length)]);
        }
        return {
            channel: "temple",
            tags: { mood: "ORACLE", pose: "BROADCAST" },
            text: picked.join(" ")
        };
    }

    function renderTransmission() {
        var ch = activeCh;
        if (ch === "all") {
            var keys = ["social", "laser", "toys", "wander", "temple"];
            ch = keys[Math.floor(Math.random() * keys.length)];
        }

        var result;
        if (ch === "temple") {
            result = generateTempleWords();
        } else {
            var arr = pools[ch] || pools.social;
            var raw = arr[Math.floor(Math.random() * arr.length)];
            result = parseUtterance(raw, ch);
        }

        var chLabels = {
            social: "SOCIAL & TIERS",
            laser: "RED DOT OPS",
            toys: "FETCH PROTOCOL",
            wander: "VOID MONOLOGUE",
            temple: "TEMPLE WORDS"
        };

        metaEl.textContent = "";
        function addChip(txt, cls) {
            var sp = document.createElement("span");
            sp.className = cls ? ("tag " + cls) : "tag";
            sp.textContent = txt;
            metaEl.appendChild(sp);
        }

        addChip("CHANNEL: " + (chLabels[result.channel] || result.channel.toUpperCase()), "tag-green");
        if (result.tags.only) addChip("TIER: " + result.tags.only, "tag-yellow");
        if (result.tags.mood) addChip("MOOD: " + result.tags.mood, "");
        if (result.tags.pose) addChip("POSE: " + result.tags.pose, "tag-magenta");

        outputEl.textContent = "";
        var quote = document.createTextNode('> "' + result.text + '"');
        var cur = document.createElement("span");
        cur.className = "cursor-blink";
        outputEl.appendChild(quote);
        outputEl.appendChild(cur);

        var entry = document.createElement("div");
        entry.className = "oracle-log-entry";
        var strong = document.createElement("strong");
        strong.textContent = "[" + (chLabels[result.channel] || result.channel.toUpperCase()) + "] ";
        entry.appendChild(strong);
        entry.appendChild(document.createTextNode(result.text));
        logEl.insertBefore(entry, logEl.firstChild);
    }

    channelBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            channelBtns.forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            activeCh = btn.getAttribute("data-ch");
            renderTransmission();
        });
    });

    triggerBtn.addEventListener("click", renderTransmission);
    clearBtn.addEventListener("click", function () {
        logEl.textContent = "";
        var entry = document.createElement("div");
        entry.className = "oracle-log-entry";
        var s = document.createElement("strong");
        s.textContent = "[CLEARED] ";
        entry.appendChild(s);
        entry.appendChild(document.createTextNode("Signal buffer purged."));
        logEl.appendChild(entry);
    });

    updateCorpusCount();

    // Quietly load the full live NeuralDog corpus when served over HTTP(S)
    if (window.fetch && window.location.protocol !== "file:") {
        var sources = [
            { key: "social", url: "adrift/agent/AgentUtterances.txt" },
            { key: "laser", url: "adrift/agent/AgentUtterancesLaser.txt" },
            { key: "toys", url: "adrift/agent/ToysUtterances.txt" },
            { key: "wander", url: "adrift/agent/AgentUtterancesWander.txt" }
        ];
        Promise.all(sources.map(function (src) {
            return fetch(src.url, { cache: "no-cache" })
                .then(function (r) { return r.ok ? r.text() : null; })
                .then(function (txt) {
                    if (txt) {
                        var parsed = parseTildeLines(txt);
                        if (parsed.length) pools[src.key] = parsed;
                    }
                })
                .catch(function () {});
        })).then(function () {
            updateCorpusCount();
        });
    }
})();
