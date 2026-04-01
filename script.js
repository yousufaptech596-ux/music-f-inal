/**
 * SONICSTREAM PRO - CORE SYSTEM (PREMIUM + SPA ROUTING)
 */

const musicData = [
       {
        id: 0,
        artist: "Arctic Monkeys",
        category: "Rock",
        sub: "Modern Rock",
        album: "The Car (Special Edition)",
        year: "2025",
        songs: ["Mirrorball", "Body Paint", "Sculptures"],
        details: "Legendary Indie-Rock pioneers from Sheffield bringing a fresh cinematic sound.",
        achievements: "7 Brit Awards, Mercury Prize Winner.",
        instruments: ["Fender Strat", "Vintage Keys", "Drums"],
        img: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 1,
        artist: "Kamasi Washington",
        category: "Jazz",
        sub: "Modern Jazz",
        album: "Fearless Movement",
        year: "2025",
        songs: ["Dream State", "The Garden Path"],
        details: "The face of modern spiritual and orchestral jazz defining a new era.",
        achievements: "Emmy Award Nominee, Grammy Nominee.",
        instruments: ["Tenor Saxophone", "Double Bass"],
        img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 2,
        artist: "Eminem",
        category: "Rap",
        sub: "Old School",
        album: "The Death of Slim Shady",
        year: "2025",
        songs: ["Houdini", "Renaissance", "Habits"],
        details: "The legendary rapper returns with razor-sharp lyricism and classic beats.",
        achievements: "15 Grammy Awards, Academy Award Winner.",
        instruments: ["MPC 3000", "Turntables", "Vocals"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9vvs2da8OcLhUIb67h7R1KXsORpKgJDr9zQ&s",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 3,
        artist: "Ludovico Einaudi",
        category: "Classical",
        sub: "Orchestral",
        album: "Seven Days Walking",
        year: "2026",
        songs: ["Golden Butterflies", "Low Mist"],
        details: "Italian minimalist composer delivering breathtaking, emotional piano compositions.",
        achievements: "Most streamed Classical artist globally.",
        instruments: ["Grand Piano", "Violin", "Viola"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1LhgipapZKpHeV3UWanDeyx9tJONwnyi1pA&s",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    },
    {
        id: 4,
        artist: "Taylor Swift",
        category: "Pop",
        sub: "Synth Pop",
        album: "Midnights",
        year: "2022",
        songs: ["Anti-Hero", "Bejeweled"],
        details: "Record-breaking pop phenomenon dominating the global charts.",
        achievements: "14 Grammy Awards, First entire Top 10 Billboard.",
        instruments: ["Vocals", "Synthesizer"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTWVkHtQky8A0IZ08DyfP3KPVnZUWXDTlv8g&s",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: 5,
        artist: "Daft Punk",
        category: "Electronic",
        sub: "French House",
        album: "Discovery",
        year: "2001",
        songs: ["One More Time", "Digital Love"],
        details: "The masked pioneers of modern dance and electronic music.",
        achievements: "Grammy Album of the Year (Random Access Memories).",
        instruments: ["Roland TR-909", "Vocoder"],
        img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        id: 6,
        artist: "The Weeknd",
        category: "R&B",
        sub: "Synth Pop",
        album: "After Hours",
        year: "2020",
        songs: ["Blinding Lights", "Save Your Tears"],
        details: "Master of cinematic R&B and 80s-inspired synthpop.",
        achievements: "Super Bowl Halftime Show performer.",
        instruments: ["Synthesizer", "Drum Machine"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqIf5_6y9izt0kb-uJQBnvqalT2j4YQHKlzA&s",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        id: 7,
        artist: "A.R. Rahman",
        category: "World",
        sub: "Soundtrack",
        album: "Slumdog Millionaire",
        year: "2008",
        songs: ["Jai Ho", "Dreams on Fire"],
        details: "The Mozart of Madras, blending Eastern classical with electronic sounds.",
        achievements: "2 Academy Awards, 2 Grammy Awards.",
        instruments: ["Continuum", "Piano", "Orchestra"],
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQp2WaagBAbX9TinX9ktWUNUBbBnQ4Ujifug&s",
        audio: "https://dn710109.ca.archive.org/0/items/jai-ho/Jai%20Ho.mp3"
    },
    {
    id: 8,
    artist: "Talha Anjum",
    category: "Hip-Hop/Rap",
    sub: "Desi Hip Hop",
    album: "Karachi Chal (feat. Yas) - Single",
    year: "2022",
    songs: ["Karachi Chal"],
    details: "A pioneer of the Urdu rap scene and co-founder of Young Stunners, known for his deep lyricism and storytelling.",
    achievements: "Over 100M+ views on YouTube, widely considered the king of Urdu Hip Hop.",
    instruments: ["DAW", "Synthesizer", "Drum Machine"],
    img: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/7b/40/42/7b40428c-b236-4d9c-5659-8c0a35d2a26f/artwork.jpg/316x316bb.webp",
    audio: "https://bajaao.pendujatt.com.se/load/128/34695333/1499587/Karachi Chal.mp3"
}
    
];

let isRegistered = localStorage.getItem('sonicReg') === 'true';
let currentIndex = 0;
const audio = document.getElementById('mainAudio');

document.addEventListener('DOMContentLoaded', () => {
    renderGrid(musicData);
    initAuthUI();
    renderReviews();
    
    document.getElementById('mainSearch').oninput = (e) => {
        const val = e.target.value.toLowerCase();
        const filtered = musicData.filter(m => m.artist.toLowerCase().includes(val) || m.album.toLowerCase().includes(val) || m.songs[0].toLowerCase().includes(val));
        showHome(); // Ensure we are on the grid page when searching
        renderGrid(filtered);
    };

    audio.ontimeupdate = () => {
        const prog = (audio.currentTime / audio.duration) * 100;
        document.getElementById('seekSlider').value = prog || 0;
        document.getElementById('curTime').innerText = formatTime(audio.currentTime);
        document.getElementById('durTime').innerText = formatTime(audio.duration);
        document.getElementById('seekSlider').style.background = `linear-gradient(to right, var(--primary-color) ${prog}%, rgba(255,255,255,0.2) ${prog}%)`;
    };

    audio.onended = () => nextTrack();

    document.getElementById('volSlider').oninput = (e) => {
        audio.volume = e.target.value;
        const prog = e.target.value * 100;
        e.target.style.background = `linear-gradient(to right, #ffffff ${prog}%, rgba(255,255,255,0.2) ${prog}%)`;
    };

    document.getElementById('seekSlider').oninput = (e) => {
        if(audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration;
    };
    
    document.getElementById('volSlider').style.background = `linear-gradient(to right, #ffffff 80%, rgba(255,255,255,0.2) 80%)`;
});

// CORE PLAYER FUNCTIONS
function startStream(id) {
    currentIndex = id;
    const track = musicData[id];
    
    audio.src = track.audio;
    audio.play();
    
    document.getElementById('globalPlayer').classList.remove('d-none');
    document.getElementById('p-song').innerText = track.songs[0];
    document.getElementById('p-artist').innerText = track.artist;
    document.getElementById('p-img').src = track.img;
    document.getElementById('playIcon').className = 'bi bi-pause-fill fs-3 fs-md-2';
    document.querySelector('.album-art-container').classList.add('playing-spin');

    updateInfoBox(track);
}

function togglePlay() {
    if(audio.src === "") return;
    if(audio.paused) {
        audio.play();
        document.getElementById('playIcon').className = 'bi bi-pause-fill fs-3 fs-md-2';
        document.querySelector('.album-art-container').classList.add('playing-spin');
    } else {
        audio.pause();
        document.getElementById('playIcon').className = 'bi bi-play-fill fs-3 fs-md-2';
        document.querySelector('.album-art-container').classList.remove('playing-spin');
    }
}

function nextTrack() {
    currentIndex = (currentIndex + 1) % musicData.length;
    startStream(currentIndex);
}

function prevTrack() {
    currentIndex = (currentIndex - 1 + musicData.length) % musicData.length;
    startStream(currentIndex);
}

function updateInfoBox(track) {
    const box = document.getElementById('infoSidebar');
    box.classList.remove('slide-up-fade');
    void box.offsetWidth; 
    box.classList.add('slide-up-fade');

    box.innerHTML = `
        <div class="card info-box border-0 shadow-lg p-4 rounded-4">
            <img src="${track.img}" class="rounded-4 w-100 mb-4 shadow" style="aspect-ratio: 1/1; object-fit: cover;">
            <h5 class="fw-bold mb-1 fs-4">${track.artist}</h5>
            <p class="text-secondary small mb-4">${track.details}</p>
            <div class="text-start bg-dark-subtle p-3 rounded-3 mb-3 border border-dark-subtle">
                <h6 class="x-small fw-bold text-secondary text-uppercase mb-1">Current Album</h6>
                <p class="fw-semibold mb-0 text-light">${track.album} <span class="badge bg-primary ms-1">${track.year}</span></p>
            </div>
            <div class="text-start">
                <h6 class="x-small fw-bold text-secondary text-uppercase mb-2">Technical Setup</h6>
                <div class="d-flex flex-wrap gap-2 mb-4">
                    ${track.instruments.map(i => `<span class="badge bg-dark border border-secondary text-light fw-normal py-1 px-2">${i}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderGrid(data) {
    const grid = document.getElementById('musicGrid');
    if (data.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center py-5 text-secondary fade-in"><i class="bi bi-search display-1 mb-3 float-anim d-block"></i><h4>No tracks found.</h4></div>`;
        return;
    }
    
    grid.innerHTML = data.map((m, i) => `
        <div class="col-xl-3 col-lg-4 col-md-4 col-sm-6 col-6 music-card-wrapper" style="animation-delay: ${i * 0.08}s;">
            <div class="music-card group" onclick="startStream(${m.id})">
                <div class="img-wrapper">
                    <img src="${m.img}" class="w-100" style="aspect-ratio: 1/1; object-fit: cover;">
                    <div class="play-overlay">
                        <div class="play-btn-overlay"><i class="bi bi-play-fill"></i></div>
                    </div>
                </div>
                <h6 class="fw-bold text-truncate mb-1 fs-6">${m.songs[0]}</h6>
                <p class="small text-secondary text-truncate mb-3">${m.artist}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="badge bg-secondary bg-opacity-25 text-light fw-medium border border-secondary-subtle">${m.category}</span>
                    ${isRegistered 
                        ? `<button class="btn btn-sm btn-link text-success p-0" title="Download HQ Audio" onclick="event.stopPropagation(); alert('Initiating High-Res Download for ${m.songs[0]}...')"><i class="bi bi-cloud-arrow-down-fill fs-5"></i></button>`
                        : `<button class="btn btn-sm btn-link text-secondary p-0 hover-text-primary" title="Members Only" onclick="event.stopPropagation(); showAuth()"><i class="bi bi-cloud-arrow-down fs-5"></i></button>`
                    }
                </div>
            </div>
        </div>
    `).join('');
}

// LOGIC HELPERS
function handleRegister() {
    const user = document.getElementById('regUser').value;
    const email = document.getElementById('regEmail').value;
    if(!user || !email) return;
    localStorage.setItem('sonicReg', 'true');
    localStorage.setItem('sonicName', user);
    localStorage.setItem('sonicEmail', email);
    const modalEl = document.getElementById('authModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    if(modal) modal.hide();
    location.reload();
}

function initAuthUI() {
    const area = document.getElementById('authArea');
    if(isRegistered) {
        const username = localStorage.getItem('sonicName');
        area.innerHTML = `
            <div class="dropdown">
                <button class="btn btn-dark rounded-pill border border-secondary-subtle px-3 py-2 d-flex align-items-center gap-2" data-bs-toggle="dropdown">
                    <img src="https://ui-avatars.com/api/?name=${username}&background=1DB954&color=fff" class="rounded-circle" width="24" height="24">
                    <span class="fw-semibold small d-none d-md-block">${username}</span>
                </button>
                <ul class="dropdown-menu dropdown-menu-end shadow border-0 mt-2 bg-custom-modal fade-in">
                    <li><a class="dropdown-item pointer"><i class="bi bi-person-fill me-2"></i>Profile</a></li>
                    <li><a class="dropdown-item pointer"><i class="bi bi-gear-fill me-2"></i>Settings</a></li>
                    <li><hr class="dropdown-divider border-secondary"></li>
                    <li><a class="dropdown-item text-danger pointer" onclick="logout()"><i class="bi bi-box-arrow-right me-2"></i>Log Out</a></li>
                </ul>
            </div>
        `;
    } else {
        area.innerHTML = `<button class="btn btn-light text-dark px-4 py-2 rounded-pill fw-bold shadow-sm hover-scale w-100 w-lg-auto" onclick="showAuth()">Member Access</button>`;
    }
}

function showAuth() { new bootstrap.Modal(document.getElementById('authModal')).show(); }
function logout() { localStorage.clear(); location.reload(); }
function toggleTheme() {
    const t = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', t);
    document.getElementById('themeIconDesktop').className = t === 'dark' ? 'bi bi-sun-fill fs-5' : 'bi bi-moon-fill fs-5 text-dark';
    document.getElementById('themeIconMobile').className = t === 'dark' ? 'bi bi-sun-fill fs-5' : 'bi bi-moon-fill fs-5 text-dark';
}

function filterCat(m, s) {
    showHome(); // return to grid view if they were on a sub-page
    document.getElementById('heroArea').style.display = 'none';
    document.getElementById('viewTitle').innerHTML = `${s} <span class="text-secondary fs-6 ms-2">/ ${m}</span>`;
    renderGrid(musicData.filter(x => x.category === m && x.sub === s));
}

function filterYear(y) {
    showHome();
    document.getElementById('heroArea').style.display = 'none';
    document.getElementById('viewTitle').innerHTML = `Hits of ${y} <i class="bi bi-fire text-danger ms-2 pulse-anim d-inline-block"></i>`;
    renderGrid(musicData.filter(x => x.year.includes(y)));
}

function formatTime(s) { 
    if(isNaN(s)) return "0:00";
    const m = Math.floor(s/60); 
    const sc = Math.floor(s%60); 
    return `${m}:${sc<10?'0':''}${sc}`; 
}

function renderReviews() {
    const reviews = [
        { name: "Alex Chen", text: "The mastering quality on the new Arctic Monkeys album is absolutely pristine here.", rating: 5 },
        { name: "Sarah M.", text: "Finally an app that gives me the metadata and instrument details I care about!", rating: 5 },
        { name: "David K.", text: "The 2025 Kamasi Washington drops sound phenomenal in high-res.", rating: 4 }
    ];
    document.getElementById('reviewsGrid').innerHTML = reviews.map(r => `
        <div class="col-md-4"><div class="review-card p-4 h-100">
            <div class="d-flex align-items-center mb-3">
                <img src="https://ui-avatars.com/api/?name=${r.name}&background=random" class="rounded-circle me-3" width="40" height="40">
                <div><div class="fw-bold small">${r.name}</div><div class="text-warning x-small">${'<i class="bi bi-star-fill"></i>'.repeat(r.rating)}</div></div>
            </div>
            <p class="text-secondary small fst-italic mb-0">"${r.text}"</p>
        </div></div>
    `).join('');
}

// ==========================================
// SPA PAGE ROUTING SYSTEM
// ==========================================
const pageTemplates = {
    about: `
        <div class="page-header-bg text-center fade-in">
            <h1 class="display-4 fw-bolder mb-3">The Future of <span class="text-gradient">Sound</span></h1>
            <p class="lead text-secondary mx-auto" style="max-width: 700px;">Born from a passion for pure audio fidelity, we are on a mission to connect artists and audiophiles through lossless, high-resolution streaming.</p>
        </div>
        <div class="row g-4 text-center mt-2 slide-up-fade">
            <div class="col-md-4"><div class="card bg-custom-modal border-0 p-5 h-100 rounded-4"><i class="bi bi-music-note-list display-4 text-primary mb-3"></i><h3 class="fw-bold">100M+</h3><p class="text-secondary">High-Res Tracks</p></div></div>
            <div class="col-md-4"><div class="card bg-custom-modal border-0 p-5 h-100 rounded-4"><i class="bi bi-people-fill display-4 text-info mb-3"></i><h3 class="fw-bold">50M+</h3><p class="text-secondary">Active Listeners</p></div></div>
            <div class="col-md-4"><div class="card bg-custom-modal border-0 p-5 h-100 rounded-4"><i class="bi bi-globe-americas display-4 text-success mb-3"></i><h3 class="fw-bold">120</h3><p class="text-secondary">Countries Supported</p></div></div>
        </div>`,
    premium: `
        <div class="text-center mb-5 fade-in">
            <h1 class="display-5 fw-bolder">Choose Your <span class="text-gradient">Vibe</span></h1>
            <p class="text-secondary">Listen without limits. Cancel anytime.</p>
        </div>
        <div class="row g-4 justify-content-center slide-up-fade">
            <div class="col-lg-4 col-md-6"><div class="pricing-card p-5 h-100"><h4 class="fw-bold">Basic Free</h4><h2 class="display-5 fw-bolder my-3">$0<span class="fs-6 text-secondary fw-normal">/month</span></h2><ul class="list-unstyled text-secondary mb-4 space-y-3 lh-lg"><li><i class="bi bi-check text-primary me-2 fs-5"></i> Ad-supported streaming</li><li><i class="bi bi-check text-primary me-2 fs-5"></i> Standard audio quality</li><li><i class="bi bi-x text-danger me-2 fs-5"></i> No offline listening</li></ul><button class="btn btn-outline-light w-100 rounded-pill py-2" onclick="showAuth()">Current Plan</button></div></div>
            <div class="col-lg-4 col-md-6"><div class="pricing-card popular p-5 h-100"><h4 class="fw-bold">Sonic Pro</h4><h2 class="display-5 fw-bolder my-3">$9.99<span class="fs-6 text-secondary fw-normal">/month</span></h2><ul class="list-unstyled text-secondary mb-4 space-y-3 lh-lg"><li><i class="bi bi-check text-primary me-2 fs-5"></i> Ad-free music listening</li><li><i class="bi bi-check text-primary me-2 fs-5"></i> Ultra High-Res Audio (24-bit/192kHz)</li><li><i class="bi bi-check text-primary me-2 fs-5"></i> Download to listen offline</li></ul><button class="btn btn-primary-gradient w-100 rounded-pill py-2 fw-bold" onclick="showAuth()">Get Pro</button></div></div>
        </div>`,
    artists: `
        <div class="page-header-bg text-center fade-in">
            <h1 class="display-5 fw-bolder mb-3">Your Stage. <span class="text-gradient">Your Rules.</span></h1>
            <p class="text-secondary mx-auto" style="max-width: 600px;">Upload your music, access deep analytics, and keep 100% of your royalties. Join the platform built by artists, for artists.</p>
            <button class="btn btn-primary-gradient rounded-pill px-5 py-3 mt-3 fw-bold shadow">Claim Artist Profile</button>
        </div>
        <div class="row g-5 mt-2 slide-up-fade">
            <div class="col-md-4"><div class="feature-icon-box"><i class="bi bi-cloud-arrow-up"></i></div><h4 class="fw-bold">Easy Uploads</h4><p class="text-secondary small">Upload WAV and FLAC files directly to our servers with zero compression.</p></div>
            <div class="col-md-4"><div class="feature-icon-box"><i class="bi bi-graph-up-arrow"></i></div><h4 class="fw-bold">Deep Analytics</h4><p class="text-secondary small">Know exactly who is listening, where they are, and what playlists you're on.</p></div>
            <div class="col-md-4"><div class="feature-icon-box"><i class="bi bi-cash-coin"></i></div><h4 class="fw-bold">Instant Payouts</h4><p class="text-secondary small">Get paid directly to your bank account weekly with the highest royalty rates in the industry.</p></div>
        </div>`,
    careers: `
        <div class="text-center mb-5 fade-in">
            <h1 class="display-5 fw-bolder">Join the <span class="text-gradient">Band</span></h1>
            <p class="text-secondary">Help us build the future of audio tech.</p>
        </div>
        <div class="card bg-custom-modal border-0 rounded-4 overflow-hidden slide-up-fade">
            <div class="list-group list-group-flush border-0">
                <a class="list-group-item bg-transparent text-light p-4 d-flex justify-content-between align-items-center border-bottom border-secondary-subtle hover-bg pointer"><div><h5 class="fw-bold mb-1">Senior Audio Engineer</h5><span class="text-secondary small">Los Angeles, CA / Remote</span></div><i class="bi bi-arrow-right fs-4 text-primary"></i></a>
                <a class="list-group-item bg-transparent text-light p-4 d-flex justify-content-between align-items-center border-bottom border-secondary-subtle hover-bg pointer"><div><h5 class="fw-bold mb-1">Frontend Developer (React/UI)</h5><span class="text-secondary small">New York, NY / Remote</span></div><i class="bi bi-arrow-right fs-4 text-primary"></i></a>
                <a class="list-group-item bg-transparent text-light p-4 d-flex justify-content-between align-items-center hover-bg pointer"><div><h5 class="fw-bold mb-1">Artist Relations Manager</h5><span class="text-secondary small">London, UK</span></div><i class="bi bi-arrow-right fs-4 text-primary"></i></a>
            </div>
        </div>`,
    help: `
        <div class="text-center mb-5 page-header-bg fade-in">
            <h1 class="display-5 fw-bolder">How can we <span class="text-gradient">Help?</span></h1>
            <div class="position-relative mx-auto mt-4" style="max-width: 500px;"><i class="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary"></i><input type="text" class="form-control rounded-pill ps-5 py-3 border-0 bg-dark text-light shadow" placeholder="Search for troubleshooting, billing..."></div>
        </div>
        <div class="accordion accordion-custom slide-up-fade" id="faqAccordion">
            <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">How do I cancel my Pro subscription?</button></h2><div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion"><div class="accordion-body text-secondary small">You can cancel your subscription at any time by going to Profile > Settings > Billing > Cancel Subscription. You will retain Pro access until the end of your billing cycle.</div></div></div>
            <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">What audio quality does SonicStream use?</button></h2><div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion"><div class="accordion-body text-secondary small">Free tier streams at 160kbps AAC. Pro tier offers up to 24-bit/192kHz FLAC lossless audio.</div></div></div>
            <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">How do I reset my password?</button></h2><div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion"><div class="accordion-body text-secondary small">Click the "Forgot Password" link on the login modal and enter your registered email address to receive a reset link.</div></div></div>
        </div>`,
    forum: `
        <div class="d-flex justify-content-between align-items-end mb-4 fade-in">
            <div><h1 class="display-6 fw-bolder mb-1">Community <span class="text-gradient">Forum</span></h1><p class="text-secondary small mb-0">Discuss gear, artists, and share playlists.</p></div>
            <button class="btn btn-primary-gradient rounded-pill px-4 fw-bold">New Post</button>
        </div>
        <div class="card bg-custom-modal border-0 rounded-4 slide-up-fade">
            <div class="table-responsive">
                <table class="table table-dark table-hover mb-0 text-start align-middle">
                    <thead><tr><th class="py-3 px-4 bg-transparent border-bottom border-secondary-subtle text-secondary fw-normal">Topic</th><th class="py-3 bg-transparent border-bottom border-secondary-subtle text-secondary fw-normal">Replies</th><th class="py-3 px-4 bg-transparent border-bottom border-secondary-subtle text-secondary fw-normal">Activity</th></tr></thead>
                    <tbody>
                        <tr><td class="px-4 py-3 border-secondary-subtle pointer"><h6 class="mb-1 text-light fw-bold">Best headphones under $300?</h6><span class="x-small text-secondary">by AudioNerd99</span></td><td class="border-secondary-subtle text-secondary">42</td><td class="px-4 border-secondary-subtle text-secondary small">2h ago</td></tr>
                        <tr><td class="px-4 py-3 border-secondary-subtle pointer"><h6 class="mb-1 text-light fw-bold">Review: The New Arctic Monkeys Album</h6><span class="x-small text-secondary">by IndieKid</span></td><td class="border-secondary-subtle text-secondary">156</td><td class="px-4 border-secondary-subtle text-secondary small">5h ago</td></tr>
                        <tr><td class="px-4 py-3 border-secondary-subtle pointer"><h6 class="mb-1 text-light fw-bold">Share your Lo-Fi Study Playlists here!</h6><span class="x-small text-secondary">by StudyBeats</span></td><td class="border-secondary-subtle text-secondary">89</td><td class="px-4 border-secondary-subtle text-secondary small">1d ago</td></tr>
                    </tbody>
                </table>
            </div>
        </div>`,
    guidelines: `
        <div class="card bg-custom-modal border-0 p-4 p-md-5 rounded-4 mx-auto fade-in" style="max-width: 800px;">
            <h1 class="display-6 fw-bolder mb-4">Community <span class="text-gradient">Guidelines</span></h1>
            <p class="text-light fw-bold">1. Be Respectful</p><p class="text-secondary small mb-4">Harassment, hate speech, and bullying are strictly prohibited. Treat all artists and fellow listeners with respect.</p>
            <p class="text-light fw-bold">2. No Spam</p><p class="text-secondary small mb-4">Do not post repetitive promotional links, fake track uploads, or misleading metadata.</p>
            <p class="text-light fw-bold">3. Copyright</p><p class="text-secondary small mb-4">Only upload music that you own the rights to. Unauthorized uploads will be removed and accounts may be suspended.</p>
        </div>`,
    assets: `
        <div class="text-center mb-5 fade-in">
            <h1 class="display-5 fw-bolder">Brand <span class="text-gradient">Assets</span></h1>
            <p class="text-secondary">Official logos and guidelines for press use.</p>
        </div>
        <div class="row g-4 slide-up-fade">
            <div class="col-md-6"><div class="card bg-custom-modal border-0 p-4 rounded-4 text-center h-100"><div class="bg-dark p-5 rounded-3 mb-3 d-flex justify-content-center align-items-center border border-secondary-subtle"><span class="fw-bold fs-3 text-light"><i class="bi bi-vinyl-fill text-primary me-2"></i>SONICSTREAM</span></div><h5 class="fw-bold">Primary Logo (Dark)</h5><button class="btn btn-sm btn-outline-light rounded-pill mt-2 px-4"><i class="bi bi-download me-2"></i> Download SVG</button></div></div>
            <div class="col-md-6"><div class="card bg-custom-modal border-0 p-4 rounded-4 text-center h-100"><div class="bg-light p-5 rounded-3 mb-3 d-flex justify-content-center align-items-center border border-secondary-subtle"><span class="fw-bold fs-3 text-dark"><i class="bi bi-vinyl-fill text-primary me-2"></i>SONICSTREAM</span></div><h5 class="fw-bold">Primary Logo (Light)</h5><button class="btn btn-sm btn-outline-light rounded-pill mt-2 px-4"><i class="bi bi-download me-2"></i> Download SVG</button></div></div>
        </div>`
};

function showHome() { 
    document.getElementById('pageView').classList.add('d-none');
    document.getElementById('homeView').classList.remove('d-none');
    document.getElementById('heroArea').style.display = 'block';
    document.getElementById('viewTitle').innerText = "Trending Now"; 
    document.getElementById('mainSearch').value = "";
    renderGrid(musicData); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadPage(pageId) {
    document.getElementById('homeView').classList.add('d-none');
    document.getElementById('heroArea').style.display = 'none';
    const pageView = document.getElementById('pageView');
    pageView.innerHTML = pageTemplates[pageId];
    pageView.classList.remove('d-none');
    
    // Close mobile nav if it's open
    const navBar = document.getElementById('navRes');
    if(navBar.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navBar);
        bsCollapse.hide();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}