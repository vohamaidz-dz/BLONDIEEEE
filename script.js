    let audioCtx = null;
    function playSoftClick() {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.value = 660;
            gain.gain.value = 0.1;
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.2);
            osc.stop(audioCtx.currentTime + 0.2);
        } catch(e) {}
    }
    
    const heartbeatAudio = new Audio();
    heartbeatAudio.src = "songs/heartbeat.mp3";
    heartbeatAudio.loop = true;
    heartbeatAudio.volume = 0.2;
    let isHeartActive = false;
    function startHeartbeatRomance() {
        if (!isHeartActive) {
            heartbeatAudio.play().catch(e => console.log("heartbeat ambient blocked, will autoplay on user gesture"));
            isHeartActive = true;
        }
    }
    
    const playlist = [
        { name: "✦ FOR YOU & ME ✦", file: "songs/C1 (1).m4a", desc: "endless kisses" },
        { name: "🌙 LUNAR WHISPERS", file: "songs/C1.2.m4a", desc: "Late night talks under a silver moon." },
        { name: "💫 Closer to the heart", file: "songs/closer to the heart.mp3", desc: "For every heartbeat that crossed the distance." },
        { name: "⭐ Echoes", file: "songs/echoes.mp3", desc: "You turned my chaos into constellations." },
        { name: "❤️‍🔥 Hypnotize", file: "songs/Hypnotize.mp3", desc: "a very sassy fun song haha" }
    ];
    
    const stars = [
        { 
            name: "DEAR VINVIN", 
            x: 12, 
            y: 28, 
            glow: "#ffaa7c", 
            type: "letter", 
            title: "A Letter to My Number One", 
            body: `Dear VinVin,<br><br>
            You have always been on my side ever since the day I met you. Through every high and every low, through every late-night spiral and every small victory — you stayed. You didn't just stand beside me; you held my hand when I forgot how to walk.<br><br>
            You are my mentor, my teacher, my guitar star, my scientist, my engineer, my number one, my blondie... but mostly — you are my best friend. The dearest person in my heart. The one I run to when the world feels too loud.<br><br>
            I want you to know something, and I need you to really hear it:<br><br>
            <strong>I always love you.</strong> Not just on birthdays. Not just when things are easy. Always.<br>
            You are always loved. Even on the days you forget.<br>
            You are never alone. Not for a single second.<br>
            I am always here. Right by your side. In the good, in the bad, in the quiet, in the chaos.<br><br>
            Thank you for being the person who taught me that friendship can feel like home. Thank you for every guitar record, every rocket fact, every stupid joke that made me laugh until I couldn't breathe. Thank you for existing in the same universe as me.<br><br>
            Yours, always and infinitely.<br>
            — Your person.`
        },
        { 
            name: "THE MIXTAPE", 
            x: 28, 
            y: 62, 
            glow: "#74b9ff", 
            type: "music", 
            title: "COSMIC SOUNDTRACK", 
            body: "Every melody is a confession. These songs are the ones that reminded me of you — of us. The ones we shared at 2am, the ones you played on your guitar, the ones that became the background of our story." 
        },
        { 
            name: "ORIGIN STORY", 
            x: 58, 
            y: 38, 
            glow: "#a29bfe", 
            type: "origin", 
            title: "The Nebula of Us", 
            body: `It started quietly — a hello across static, a shared laugh, a guitar record at 2am that you played just because I asked. I didn't know then that I was listening to the soundtrack of the rest of my life.<br><br>
            You showed me that friendship could be fierce and soft at the same time. That someone could teach you rocket science and still make you feel like the most important thing in the room. That a person could be a mentor and a best friend and a home, all wrapped into one chaotic, brilliant, beautiful soul.<br><br>
            That first spark? It never died. It just grew into a galaxy. And I'm still here, orbiting you, grateful every single day.`
        },
        { 
            name: "✦ 100 REASONS ✦", 
            x: 82, 
            y: 72, 
            glow: "#fdcb6e", 
            type: "reasons" 
        },
        { 
            name: "THE ARCHIVE OF LIGHT", 
            x: 45, 
            y: 85, 
            glow: "#74d7ff", 
            type: "archive", 
            title: "Moments That Became Forever", 
            body: `The way you laugh — like the universe just told you a secret.<br>
            The way you smile — soft, rare, and worth every star in the sky.<br>
            The way you talk about rockets — like you're describing magic.<br>
            The way you play guitar — like your fingers know a language my heart understands.<br>
            The way you care — deeply, fiercely, without expecting anything back.<br>
            The way you exist — unapologetically, brilliantly, wonderfully you.<br><br>
            These are the moments I hold. The ones that turned ordinary days into constellations. Thank you for every single one.`
        }
    ];
    
    function generate100Reasons() {
        let reasons = [
            "I love the way you laugh — it sounds like joy with no filter.",
            "I love the way you smile — like the sun finally decided to rest in you.",
            "I love the way you treat me — gently, honestly, like I actually matter.",
            "I love the way you care about me — even when I forget to care about myself.",
            "I love the way you dress — like you don't try, but somehow you always look like art.",
            "I love the way you talk — your voice is my favorite frequency.",
            "I love the way you joke — stupid, brilliant, and exactly what I need.",
            "I love the way you make me happy — quietly, consistently, without even realizing it.",
            "I love the way you talk about your interests — like a poet who accidentally became an engineer.",
            "I love the way you make bombs (hahaha) — your chaos is absolutely beautiful.",
            "I love the way you talk about rockets — like you're describing how to touch heaven.",
            "I love the way you play the guitar — your fingers find notes my heart was missing.",
            "I love the songs you make — they feel like letters you didn't know you were writing to me.",
            "I love that you're so educated — but never once made me feel small.",
            "I love how you solve problems — calmly, cleverly, like a scientist with a soft heart.",
            "I love how you care about me so much — it still catches me off guard.",
            "I love how you always try your best — even when the world tries to break you.",
            "I love your patience — especially when I don't deserve it.",
            "I love your honesty — even when it's hard to hear.",
            "I love your ambition — you make me believe in chasing impossible things.",
            "I love your vulnerability — the way you let me see the real you.",
            "I love your strength — you've been through so much and you're still here.",
            "I love your kindness — the kind that doesn't ask for anything back.",
            "I love your mind — it's the most fascinating place I've ever been.",
            "I love your hands — whether they're holding a guitar or me.",
            "I love your eyes — they've seen pain, but they still look at me with warmth.",
            "I love your voice — in the endless nights, and at every time always.",
            "I love the way you say my name — like it means something.",
            "I love that you remember the small things — because you actually listen.",
            "I love your late-night texts — chaotic, honest, perfect.",
            "I love the way you get excited — like a kid who just discovered fire.",
            "I love your taste in music — you've introduced me to entire universes.",
            "I love how you make me feel seen — really seen.",
            "I love that you challenge me — you make me want to be better.",
            "I love your weirdness — it matches mine.",
            "I love the way you exist — unapologetically, beautifully, completely you.",
            "I love that you're my mentor — you teach me without making me feel dumb.",
            "I love that you're my best friend — my first call, my safe place.",
            "I love your mind — full of facts, dreams, and quiet magic.",
            "I love your cooking — even when it's chaotic.",
            "I love the way you dance — I like it even tho you never really do it hahaha",
            "I love how cool you are — its one of the reasons you have so many people loving you.",
            "I love your forgiveness — you've forgiven me more than I deserve.",
            "I love your loyalty — once you're in, you're all in.",
            "I love your creativity — it spills into everything you do.",
            "I love your curiosity — you never stop asking 'why'.",
            "I love the way you hold space for me — even when you're struggling yourself.",
            "I love your silence — sometimes it says more than words ever could.",
            "I love your courage — facing the world even when it scares you.",
            "I love your humor — funny, smart, and exactly my kind.",
            "I love the way you apologize — genuinely, without ego.",
            "I love the way you celebrate others — like their joy is your joy.",
            "I love that you're not afraid to cry — it makes you real.",
            "I love your dreams — they're huge, and I believe in every single one.",
            "I love your failures — because you always get back up.",
            "I love your hands — they fix things, build things, create things.",
            "I love your focus — when you're in the zone, nothing can stop you.",
            "I love your chaos — it makes life interesting.",
            "I love your calm — it makes life safe.",
            "I love the way you listen — like what I say actually matters.",
            "I love your voice on voice calls — I love hearing it more than you know.",
            "I love your advice — it's saved me more times than I can count.",
            "I love that you're you — not trying to be anyone else.",
            "I love your presence — just being near you makes things better.",
            "I love your hair — its iconic.",
            "I love your generosity — you give without keeping score.",
            "I love your humility — you're brilliant but never arrogant.",
            "I love your passion — it's contagious.",
            "I love your wisdom — you're old in the best way.",
            "I love your youth — you're young in the best way too.",
            "I love your hugs — they feel like coming home even virtually haha.",
            "I love your jokes — even the ones that make me groan.",
            "I love the way you defend me — like it's instinct.",
            "I love the way you trust me — it means everything.",
            "I love your handwriting — it's yours, and I'd recognize it anywhere (I still haven't seen it but I feel it)",
            "I love your taste in movies — we're always on the same page.",
            "I love the way you think — different from anyone I know.",
            "I love your peace — the quiet you bring into my chaos.",
            "I love your fire — the passion that lights you up.",
            "I love your growth — watching you become more yourself every day.",
            "I love your scars — they tell a story of survival.",
            "I love your future — because I get to be part of it.",
            "I love your past — because it led you to me.",
            "I love your now — because right now, you're here, and that's enough.",
            "I love the way you make me brave — you make me want to try.",
            "I love the way you make me soft — you're the only one who sees that side.",
            "I love that you're my person — and I'm yours.",
            "I love that you chose me — out of all the people in the world.",
            "I love that you stayed — even when it would have been easier to leave.",
            "I love your face — every tired, happy, sad, glowing version of it.",
            "I love your soul — it's the most beautiful thing I've ever known.",
            "I love the way you love — deeply, quietly, endlessly.",
            "I love you for all the reasons I can put into words...",
            "...and all the reasons I'll never be able to.",
            "I love you because you're Alvin — just Alvin.",
            "And that's more than enough.",
            "I love you — for no reason at all. Just because you exist.",
            "I love you — today, tomorrow, and every day after.",
            "I love you — not despite who you are, but because of who you are.",
            "I love you. Always. Forever. No matter what."
        ];
        
        return reasons.slice(0, 100);
    }
    const oneHundredReasons = generate100Reasons();
    
    function openM(star) {
        playSoftClick();
        const overlay = document.getElementById('overlay');
        const bodyDiv = document.getElementById('m-body');
        document.getElementById('m-title').innerHTML = star.name.toUpperCase() + " ✦";
        bodyDiv.innerHTML = '';
        
        if(star.type === 'reasons') {
            const grid = document.createElement('div');
            grid.className = 'reason-grid';
            oneHundredReasons.forEach((reason, idx) => {
                const box = document.createElement('div');
                box.className = 'reason-box';
                box.innerHTML = `<strong style="color:#ffcc88;">#${idx+1}</strong><p style="margin-top:8px; font-size:0.95rem;">${reason}</p>`;
                grid.appendChild(box);
            });
            bodyDiv.appendChild(grid);
        } 
        else if(star.type === 'music') {
            const listDiv = document.createElement('div');
            listDiv.className = 'track-list';
            playlist.forEach((t, idx) => {
                const trackEl = document.createElement('div');
                trackEl.className = 'track';
                trackEl.innerHTML = `<span><strong>${t.name}</strong><br><span style="font-size:0.7rem;">${t.desc}</span></span><span>◉ PLAY</span>`;
                trackEl.onclick = (e) => { e.stopPropagation(); playTrack(idx); closeM(); };
                listDiv.appendChild(trackEl);
            });
            bodyDiv.appendChild(listDiv);
            const desc = document.createElement('div');
            desc.className = 'prose';
            desc.style.marginTop = '24px';
            desc.style.textAlign = 'center';
            desc.innerHTML = `<p style="font-size:0.85rem;">✦ Each note is a love letter in sound. Touch to feel the heartbeat of our universe. ✦</p>`;
            bodyDiv.appendChild(desc);
        } 
        else {
            const proseDiv = document.createElement('div');
            proseDiv.className = 'prose';
            proseDiv.innerHTML = `<h2 style="font-family: 'Cormorant Garamond', serif; color:#ffcc88;">${star.title || star.name}</h2><br><p style="font-size:1.1rem;">${star.body}</p>`;
            bodyDiv.appendChild(proseDiv);
        }
        
        overlay.style.display = 'flex';
        setTimeout(() => overlay.style.opacity = '1', 20);
    }
    
    function closeM() {
        playSoftClick();
        const overlay = document.getElementById('overlay');
        overlay.style.opacity = '0';
        setTimeout(() => overlay.style.display = 'none', 400);
    }
    
    let audioElem = new Audio();
    audioElem.volume = 0.35;
    let currentTrackIndex = 0;
    
    function playTrack(index) {
        playSoftClick();
        if(playlist[index]) {
            currentTrackIndex = index;
            audioElem.src = playlist[index].file;
            document.getElementById('track-name').innerHTML = playlist[index].name;
            audioElem.play().catch(e => console.log("audio blocked, user interaction needed"));
            document.getElementById('p-icon').innerText = "⏸";
        }
    }
    
    function toggleAudio() {
        if(audioElem.paused) {
            audioElem.play().catch(e=>console.log);
            document.getElementById('p-icon').innerText = "⏸";
        } else {
            audioElem.pause();
            document.getElementById('p-icon').innerText = "▶";
        }
        playSoftClick();
    }
    window.toggleAudio = toggleAudio;
    
    function launchMainUniverse() {
        const introDiv = document.getElementById('cinematicIntro');
        introDiv.style.transition = "opacity 2s ease, visibility 0s linear 2s";
        introDiv.style.opacity = "0";
        setTimeout(() => {
            introDiv.style.display = 'none';
            document.getElementById('stage').style.opacity = '1';
            document.getElementById('moon').style.opacity = '1';
            document.getElementById('hud').style.display = 'flex';
            startHeartbeatRomance();
            if(playlist.length) playTrack(0);
        }, 2000);
    }
    
    function initParallax() {
        const container = document.getElementById('parallaxWrap');
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) - 0.5;
            const y = (e.clientY / window.innerHeight) - 0.5;
            container.style.transform = `translate(${x * 18}px, ${y * 12}px)`;
        });
    }
    
    function buildWorld() {
        const stage = document.getElementById('stage');
        for(let i=0; i<450; i++) {
            const starlet = document.createElement('div');
            starlet.className = 'bg-star';
            let size = Math.random() * 2.5 + 0.6;
            starlet.style.width = size + 'px';
            starlet.style.height = size + 'px';
            starlet.style.left = Math.random() * 100 + '%';
            starlet.style.top = Math.random() * 100 + '%';
            starlet.style.animationDelay = Math.random() * 5 + 's';
            starlet.style.animationDuration = Math.random() * 4 + 2 + 's';
            starlet.style.background = `rgba(255, 235, 190, ${Math.random() * 0.8 + 0.2})`;
            stage.appendChild(starlet);
        }
        
        stars.forEach((star, idx) => {
            const nodeDiv = document.createElement('div');
            nodeDiv.className = 'node';
            nodeDiv.style.left = star.x + '%';
            nodeDiv.style.top = star.y + '%';
            nodeDiv.style.setProperty('--glow', star.glow);
            nodeDiv.style.animationDelay = (idx * 0.2) + 's';
            nodeDiv.innerHTML = `<div class="node-core"></div><div class="node-label">${star.name}</div>`;
            nodeDiv.onclick = (e) => { e.stopPropagation(); openM(star); };
            stage.appendChild(nodeDiv);
        });
        
        const cursorDiv = document.getElementById('cursor');
        document.addEventListener('mousemove', (e) => {
            cursorDiv.style.left = e.clientX + 'px';
            cursorDiv.style.top = e.clientY + 'px';
        });
        const interactiveElements = document.querySelectorAll('.node, .track, .close-x, #p-icon, .intro-btn');
        const addActive = () => cursorDiv.classList.add('active');
        const removeActive = () => cursorDiv.classList.remove('active');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', addActive);
            el.addEventListener('mouseleave', removeActive);
        });
        document.getElementById('beginJourneyBtn').addEventListener('click', () => {
            playSoftClick();
            launchMainUniverse();
        });
        document.getElementById('p-icon').addEventListener('click', toggleAudio);
    }
    
    function fixVideo() {
        const video = document.getElementById('introVideo');
        if(video) video.play().catch(e=>console.log("auto video blocked but ok"));
    }
    
    window.onload = () => {
        buildWorld();
        initParallax();
        fixVideo();
        document.body.addEventListener('click', function initAudioOnFirstClick() {
            if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
            heartbeatAudio.play().catch(e=>{});
            document.body.removeEventListener('click', initAudioOnFirstClick);
        }, { once: true });
    };