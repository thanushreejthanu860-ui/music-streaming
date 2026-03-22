// SoundWave — Demo Mode (GitHub Pages)
const state = { user: null, songs: [], playlists: [], currentPlaylist: null, favorites: [] };

const DEMO_SONGS = [
  { song_id:1, song_title:'Blinding Lights',   artist_name:'The Weeknd',      album_name:'After Hours',      duration:200, cover_url:'https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png',       file_url:'', genre:'Pop' },
  { song_id:2, song_title:'Levitating',         artist_name:'Dua Lipa',        album_name:'Future Nostalgia', duration:203, cover_url:'https://upload.wikimedia.org/wikipedia/en/f/f6/Dua_Lipa_-_Future_Nostalgia_%28Official_Album_Cover%29.png', file_url:'', genre:'Pop' },
  { song_id:3, song_title:'Stay',               artist_name:'The Kid LAROI',   album_name:'Single',           duration:141, cover_url:'https://upload.wikimedia.org/wikipedia/en/9/9f/The_Kid_Laroi_Stay.jpg',               file_url:'', genre:'Pop' },
  { song_id:4, song_title:'Starboy',            artist_name:'The Weeknd',      album_name:'Starboy',          duration:230, cover_url:'https://upload.wikimedia.org/wikipedia/en/3/39/The_Weeknd_-_Starboy.png',              file_url:'', genre:'Pop' },
  { song_id:5, song_title:'Midnight City',      artist_name:'M83',             album_name:'Hurry Up',         duration:243, cover_url:'https://upload.wikimedia.org/wikipedia/en/6/6e/M83_-_Hurry_Up%2C_We%27re_Dreaming.jpg', file_url:'', genre:'Electronic' },
  { song_id:6, song_title:'Strobe',             artist_name:'deadmau5',        album_name:'For Lack of a Better Name', duration:600, cover_url:'https://upload.wikimedia.org/wikipedia/en/6/6d/Deadmau5forlackofabettername.jpg', file_url:'', genre:'Electronic' },
  { song_id:7, song_title:'Holocene',           artist_name:'Bon Iver',        album_name:'Bon Iver',         duration:261, cover_url:'https://upload.wikimedia.org/wikipedia/en/b/b4/Bon_Iver_-_Bon_Iver%2C_Bon_Iver.jpg',   file_url:'', genre:'Indie' },
  { song_id:8, song_title:'Electric Feel',      artist_name:'MGMT',            album_name:'Oracular Spectacular', duration:230, cover_url:'https://upload.wikimedia.org/wikipedia/en/6/6d/MGMT_-_Oracular_Spectacular.jpg', file_url:'', genre:'Indie' },
  { song_id:9, song_title:'Nightcall',          artist_name:'Kavinsky',        album_name:'OutRun',           duration:242, cover_url:'https://upload.wikimedia.org/wikipedia/en/6/6e/Kavinsky_-_OutRun.jpg',                file_url:'', genre:'Synthwave' },
  { song_id:10,song_title:'A Real Hero',        artist_name:'College',         album_name:'Single',           duration:258, cover_url:'https://i.scdn.co/image/ab67616d0000b273e8b066f70c206551210d902b', file_url:'', genre:'Synthwave' },
  { song_id:11,song_title:'The Night We Met',   artist_name:'Lord Huron',      album_name:'Strange Trails',   duration:213, cover_url:'https://upload.wikimedia.org/wikipedia/en/2/2e/Lord_Huron_Strange_Trails.jpg',         file_url:'', genre:'Folk' },
  { song_id:12,song_title:'Skinny Love',        artist_name:'Bon Iver',        album_name:'For Emma',         duration:222, cover_url:'https://upload.wikimedia.org/wikipedia/en/a/a4/Bon_Iver_-_For_Emma%2C_Forever_Ago.jpg', file_url:'', genre:'Folk' },
  { song_id:13,song_title:'Cherry Wine',        artist_name:'Hozier',          album_name:'Hozier',           duration:242, cover_url:'https://upload.wikimedia.org/wikipedia/en/4/4e/Hozier_-_Hozier_%28album%29.jpg',       file_url:'', genre:'Folk' },
  { song_id:14,song_title:'Breathe',            artist_name:'Télépopmusik',    album_name:'Genetic World',    duration:248, cover_url:'https://i.scdn.co/image/ab67616d0000b2737f4e0e8e1b3e3e3e3e3e3e3e', file_url:'', genre:'Chill' },
  { song_id:15,song_title:'Sunset Lover',       artist_name:'Petit Biscuit',   album_name:'Presence',         duration:222, cover_url:'https://upload.wikimedia.org/wikipedia/en/4/4e/Petit_Biscuit_-_Presence.jpg',          file_url:'', genre:'Chill' },
  { song_id:16,song_title:'Unstoppable',        artist_name:'Sia',             album_name:'This Is Acting',   duration:217, cover_url:'https://upload.wikimedia.org/wikipedia/en/5/5e/Sia_-_This_Is_Acting.png',              file_url:'', genre:'Workout' },
];

state.songs = DEMO_SONGS;

// ── Format time ──────────────────────────────────────────────────────────
function fmt(s) {
  s = Math.floor(s || 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function esc(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function emptyState(icon, msg) {
  return `<div class="empty-state"><div class="empty-icon">${icon}</div><p>${msg}</p></div>`;
}

// ── Auth Modal — skip, go guest ──────────────────────────────────────────
const authModal = document.getElementById('authModalOverlay');
function hideAuthModal() { authModal.classList.add('hidden'); }
function showAuthModal() { authModal.classList.remove('hidden'); }

document.getElementById('continueAsGuest').addEventListener('click', (e) => {
  e.preventDefault(); hideAuthModal(); renderAll();
});
document.getElementById('tabLogin').addEventListener('click', () => {});
document.getElementById('tabRegister').addEventListener('click', () => {});
document.getElementById('switchToRegister').addEventListener('click', (e) => { e.preventDefault(); });
document.getElementById('switchToLogin').addEventListener('click', (e) => { e.preventDefault(); });

document.getElementById('authBtnLogin').addEventListener('click', () => {
  const u = document.getElementById('authLoginUsername').value.trim();
  if (!u) return;
  state.user = { username: u };
  hideAuthModal();
  updateUserUI();
  renderAll();
});

document.getElementById('authBtnRegister').addEventListener('click', () => {
  const u = document.getElementById('authRegUsername').value.trim();
  if (!u) return;
  state.user = { username: u };
  hideAuthModal();
  updateUserUI();
  renderAll();
});

document.getElementById('btnSidebarAuth').addEventListener('click', () => showAuthModal());

function logout() {
  state.user = null;
  state.favorites = [];
  state.playlists = [];
  updateUserUI();
  showAuthModal();
}
document.getElementById('btnLogout').addEventListener('click', logout);
document.getElementById('btnLogout2').addEventListener('click', logout);

function updateUserUI() {
  const loggedIn = Boolean(state.user);
  const username = state.user?.username || '';
  const initial  = username.charAt(0).toUpperCase();

  document.getElementById('sidebarUserInfo').classList.toggle('hidden', !loggedIn);
  document.getElementById('sidebarUsername').textContent = username;
  document.getElementById('userAvatar').textContent = initial;
  document.getElementById('btnSidebarAuth').classList.toggle('hidden', loggedIn);
  document.getElementById('topbarUser').classList.toggle('hidden', !loggedIn);
  document.getElementById('topbarUsername').textContent = username;
  document.getElementById('accountLoggedIn').classList.toggle('hidden', !loggedIn);
  document.getElementById('accountUsername').textContent = username;
  document.getElementById('accountAvatar').textContent = initial;
  document.querySelector('.auth-grid').classList.toggle('hidden', loggedIn);
  document.getElementById('btnToggleUpload').classList.toggle('hidden', !loggedIn);
  document.getElementById('createPlaylistWrap').classList.toggle('hidden', !loggedIn);
}

// ── Navigation ───────────────────────────────────────────────────────────
function setSection(key) {
  document.querySelectorAll('.section').forEach((s) => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
  document.getElementById(`section${key.charAt(0).toUpperCase() + key.slice(1)}`)?.classList.add('active');
  document.querySelector(`.nav-item[data-section="${key}"]`)?.classList.add('active');
}

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const s = item.dataset.section;
    setSection(s);
    if (s === 'favorites') renderFavorites();
    if (s === 'recent')    renderRecent();
    if (s === 'playlists') renderPlaylists();
    if (s === 'library')   renderLibrary();
  });
});

document.getElementById('btnMenu').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ── Greeting ─────────────────────────────────────────────────────────────
function setGreeting() {
  const h = new Date().getHours();
  document.getElementById('greeting').textContent = h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : 'Evening';
}

// ── Genre Folders ─────────────────────────────────────────────────────────
const GENRE_MAP = {
  Pop:['pop','indie pop'], Electronic:['electronic','edm','house'],
  Indie:['indie','alternative'], Synthwave:['synthwave','retro'],
  Folk:['folk','acoustic'], Dream:['dream pop','dream','shoegaze'],
  Chill:['chill','lo-fi'], Workout:['workout','hip hop','rock'],
};

let activeGenre = 'all';

function filterByGenre(genre) {
  if (genre === 'all') return state.songs;
  const keys = GENRE_MAP[genre] || [genre.toLowerCase()];
  return state.songs.filter((s) => {
    const g = (s.genre || '').toLowerCase();
    return keys.some((k) => g.includes(k));
  });
}

document.querySelectorAll('.folder-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.folder-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    activeGenre = chip.dataset.genre;
    applyGenreFilter();
  });
});

document.querySelectorAll('.genre-card').forEach((card) => {
  card.addEventListener('click', () => {
    const genre = card.dataset.genre;
    document.querySelectorAll('.folder-chip').forEach((c) => c.classList.toggle('active', c.dataset.genre === genre));
    activeGenre = genre;
    applyGenreFilter();
    document.getElementById('homeSongsLabel').scrollIntoView({ behavior: 'smooth' });
  });
});

function applyGenreFilter() {
  const filtered = filterByGenre(activeGenre);
  document.getElementById('homeSongsLabel').textContent = activeGenre === 'all' ? 'All Songs' : `${activeGenre} Songs`;
  const featured = document.getElementById('featuredGrid');
  const grid     = document.getElementById('homeSongGrid');
  const top = filtered.slice(0, 8);
  featured.innerHTML = top.length ? top.map((s, i) => songCard(s, i)).join('') : emptyState('🎵', 'No songs in this genre.');
  grid.innerHTML     = filtered.map((s, i) => songRow(s, i)).join('');
  bindEvents(featured, top, 'card');
  bindEvents(grid, filtered, 'row');
}

// ── Song Templates ────────────────────────────────────────────────────────
function songCard(song, i) {
  const cover = song.cover_url ? `<img src="${song.cover_url}" alt="" loading="lazy" onerror="this.parentElement.innerHTML='🎵'" />` : '🎵';
  return `<div class="featured-card" data-index="${i}">
    <div class="card-cover">${cover}</div>
    <div class="card-play-overlay">▶</div>
    <div class="card-info">
      <div class="card-title">${esc(song.song_title)}</div>
      <div class="card-sub">${esc(song.artist_name)}</div>
    </div>
  </div>`;
}

function songRow(song, i, opts = {}) {
  const cover  = song.cover_url ? `<img src="${song.cover_url}" alt="" loading="lazy" onerror="this.parentElement.innerHTML='🎵'" />` : '🎵';
  const isFav  = state.favorites.includes(song.song_id);
  const favBtn = `<button class="btn-icon btn-fav ${isFav ? 'active' : ''}" title="Favorite">♥</button>`;
  const addBtn = `<button class="btn-icon btn-add-pl" title="Add to playlist">＋</button>`;
  const remBtn = opts.showRemove ? `<button class="btn-icon btn-remove" title="Remove">✕</button>` : '';
  return `<div class="song-row" data-index="${i}" data-song-id="${song.song_id}">
    <div class="song-row-num">${i + 1}</div>
    <div class="song-row-cover">${cover}</div>
    <div class="song-row-meta">
      <div class="song-row-title">${esc(song.song_title)}</div>
      <div class="song-row-artist">${esc(song.artist_name)} · ${esc(song.album_name || 'Single')}</div>
    </div>
    <div class="song-row-duration">${fmt(song.duration)}</div>
    <div class="song-row-actions">${favBtn}${addBtn}${remBtn}</div>
  </div>`;
}

function bindEvents(container, songs, type) {
  container.querySelectorAll(type === 'card' ? '.featured-card' : '.song-row').forEach((el) => {
    const idx = parseInt(el.dataset.index);
    el.addEventListener('click', (e) => {
      if (e.target.closest('.song-row-actions')) return;
      playSong(songs[idx], songs, idx);
    });
    el.querySelector('.btn-fav')?.addEventListener('click', (e) => { e.stopPropagation(); toggleFav(songs[idx]); renderAll(); });
    el.querySelector('.btn-add-pl')?.addEventListener('click', (e) => { e.stopPropagation(); openPlaylistModal(songs[idx]); });
    el.querySelector('.btn-remove')?.addEventListener('click', (e) => { e.stopPropagation(); removeFromPlaylist(songs[idx]); });
  });
}

// ── Render helpers ────────────────────────────────────────────────────────
function renderAll() { applyGenreFilter(); renderLibrary(); }

function renderLibrary(query = '') {
  const songs = query ? state.songs.filter((s) =>
    s.song_title.toLowerCase().includes(query) || s.artist_name.toLowerCase().includes(query)
  ) : state.songs;
  const el = document.getElementById('librarySongList');
  el.innerHTML = songs.map((s, i) => songRow(s, i)).join('');
  bindEvents(el, songs, 'row');
}

function renderFavorites() {
  const songs = state.songs.filter((s) => state.favorites.includes(s.song_id));
  const el = document.getElementById('favoritesList');
  el.innerHTML = songs.length ? songs.map((s, i) => songRow(s, i, { isFav: true })).join('') : emptyState('❤️', 'No favorites yet. Heart a song!');
  bindEvents(el, songs, 'row');
}

let recentPlayed = [];
function renderRecent() {
  const el = document.getElementById('recentList');
  el.innerHTML = recentPlayed.length ? recentPlayed.map((s, i) => songRow(s, i)).join('') : emptyState('🕐', 'Nothing played yet.');
  bindEvents(el, recentPlayed, 'row');
}

function renderPlaylists() {
  const el = document.getElementById('playlistGrid');
  if (!state.user) { el.innerHTML = emptyState('📋', 'Login to manage playlists.'); return; }
  if (!state.playlists.length) { el.innerHTML = emptyState('📋', 'No playlists yet. Create one above.'); return; }
  el.innerHTML = state.playlists.map((pl) =>
    `<div class="playlist-card" data-id="${pl.id}">
      <div class="playlist-card-icon">📋</div>
      <div class="playlist-card-name">${esc(pl.name)}</div>
      <div class="playlist-card-count">${pl.songs.length} songs</div>
    </div>`
  ).join('');
  el.querySelectorAll('.playlist-card').forEach((card) => {
    card.addEventListener('click', () => {
      const pl = state.playlists.find((p) => p.id == card.dataset.id);
      if (pl) showPlaylistDetail(pl);
    });
  });
}

// ── Favorites ─────────────────────────────────────────────────────────────
function toggleFav(song) {
  if (!state.user) { showAuthModal(); return; }
  const idx = state.favorites.indexOf(song.song_id);
  if (idx === -1) state.favorites.push(song.song_id);
  else state.favorites.splice(idx, 1);
}

// ── Playlists ─────────────────────────────────────────────────────────────
document.getElementById('btnCreatePlaylist').addEventListener('click', () => {
  if (!state.user) { showAuthModal(); return; }
  const name = document.getElementById('newPlaylistName').value.trim();
  if (!name) return;
  state.playlists.push({ id: Date.now(), name, songs: [] });
  document.getElementById('newPlaylistName').value = '';
  renderPlaylists();
});

let currentPlaylist = null;

function showPlaylistDetail(pl) {
  currentPlaylist = pl;
  document.getElementById('playlistListView').classList.add('hidden');
  document.getElementById('playlistDetailView').classList.remove('hidden');
  document.getElementById('playlistDetailTitle').textContent = pl.name;
  const el = document.getElementById('playlistDetailSongs');
  el.innerHTML = pl.songs.length ? pl.songs.map((s, i) => songRow(s, i, { showRemove: true })).join('') : emptyState('🎵', 'No songs yet.');
  bindEvents(el, pl.songs, 'row');
}

function removeFromPlaylist(song) {
  if (!currentPlaylist) return;
  currentPlaylist.songs = currentPlaylist.songs.filter((s) => s.song_id !== song.song_id);
  showPlaylistDetail(currentPlaylist);
}

document.getElementById('btnBackPlaylists').addEventListener('click', () => {
  document.getElementById('playlistDetailView').classList.add('hidden');
  document.getElementById('playlistListView').classList.remove('hidden');
});

document.getElementById('btnDeletePlaylist').addEventListener('click', () => {
  if (!currentPlaylist || !confirm('Delete this playlist?')) return;
  state.playlists = state.playlists.filter((p) => p.id !== currentPlaylist.id);
  currentPlaylist = null;
  document.getElementById('playlistDetailView').classList.add('hidden');
  document.getElementById('playlistListView').classList.remove('hidden');
  renderPlaylists();
});

// ── Playlist Modal ────────────────────────────────────────────────────────
let pendingSong = null;

function openPlaylistModal(song) {
  if (!state.user) { showAuthModal(); return; }
  pendingSong = song;
  const body = document.getElementById('modalPlaylistList');
  if (!state.playlists.length) {
    body.innerHTML = '<p style="padding:16px;color:var(--text-muted)">No playlists. Create one first.</p>';
  } else {
    body.innerHTML = state.playlists.map((pl) =>
      `<div class="modal-playlist-item" data-id="${pl.id}">${esc(pl.name)}</div>`
    ).join('');
    body.querySelectorAll('.modal-playlist-item').forEach((item) => {
      item.addEventListener('click', () => {
        const pl = state.playlists.find((p) => p.id == item.dataset.id);
        if (pl && pendingSong && !pl.songs.find((s) => s.song_id === pendingSong.song_id)) {
          pl.songs.push(pendingSong);
        }
        closeModal();
      });
    });
  }
  document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeModal() { document.getElementById('modalOverlay').classList.add('hidden'); }
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});

// ── Add by URL (demo — adds to local list) ────────────────────────────────
document.getElementById('btnToggleUpload').addEventListener('click', () => {
  document.getElementById('urlPanel').classList.toggle('hidden');
});

document.getElementById('btnAddByUrl').addEventListener('click', () => {
  const title  = document.getElementById('urlTitle').value.trim();
  const artist = document.getElementById('urlArtist').value.trim();
  const album  = document.getElementById('urlAlbum').value.trim();
  const cover  = document.getElementById('urlCover').value.trim();
  const url    = document.getElementById('urlLink').value.trim();
  if (!title || !artist || !url) { alert('Title, artist and URL are required.'); return; }
  const newSong = { song_id: Date.now(), song_title: title, artist_name: artist, album_name: album || 'Single', cover_url: cover || '', file_url: url, duration: 0, genre: 'Pop' };
  state.songs.unshift(newSong);
  ['urlTitle','urlArtist','urlAlbum','urlCover','urlLink'].forEach((id) => { document.getElementById(id).value = ''; });
  document.getElementById('urlPanel').classList.add('hidden');
  renderAll();
});

// ── Player ────────────────────────────────────────────────────────────────
const audio        = document.getElementById('audioEl');
const btnPlay      = document.getElementById('btnPlay');
const btnPrev      = document.getElementById('btnPrev');
const btnNext      = document.getElementById('btnNext');
const progressBar  = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const progressThumb= document.getElementById('progressThumb');
const currentTimeEl= document.getElementById('currentTime');
const totalTimeEl  = document.getElementById('totalTime');

let queue = [], queueIndex = 0;

function playSong(song, songList = [], index = 0) {
  queue = songList; queueIndex = index;
  if (song.file_url) {
    audio.src = song.file_url;
    audio.play().catch(() => {});
  } else {
    audio.src = '';
  }
  document.getElementById('playerTitle').textContent  = song.song_title;
  document.getElementById('playerArtist').textContent = song.artist_name;
  const cover = document.getElementById('playerCover');
  cover.innerHTML = song.cover_url ? `<img src="${song.cover_url}" alt="" onerror="this.parentElement.innerHTML='🎵'" />` : '🎵';
  btnPlay.textContent = '⏸';
  document.querySelectorAll('.song-row').forEach((r) => r.classList.remove('playing'));
  document.querySelectorAll(`.song-row[data-song-id="${song.song_id}"]`).forEach((r) => r.classList.add('playing'));
  if (!recentPlayed.find((s) => s.song_id === song.song_id)) recentPlayed.unshift(song);
  if (recentPlayed.length > 20) recentPlayed.pop();
}

btnPlay.addEventListener('click', () => {
  if (!audio.src) return;
  if (audio.paused) { audio.play(); btnPlay.textContent = '⏸'; }
  else              { audio.pause(); btnPlay.textContent = '▶'; }
});

btnNext.addEventListener('click', () => {
  if (!queue.length) return;
  queueIndex = (queueIndex + 1) % queue.length;
  playSong(queue[queueIndex], queue, queueIndex);
});

btnPrev.addEventListener('click', () => {
  if (!queue.length) return;
  queueIndex = (queueIndex - 1 + queue.length) % queue.length;
  playSong(queue[queueIndex], queue, queueIndex);
});

audio.addEventListener('ended', () => {
  if (!queue.length) return;
  queueIndex = (queueIndex + 1) % queue.length;
  playSong(queue[queueIndex], queue, queueIndex);
});

audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = pct + '%';
  progressThumb.style.left = pct + '%';
  currentTimeEl.textContent = fmt(audio.currentTime);
  totalTimeEl.textContent   = fmt(audio.duration);
});

progressBar.addEventListener('click', (e) => {
  if (!audio.duration) return;
  const rect = progressBar.getBoundingClientRect();
  audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
});

const volSlider = document.getElementById('volumeSlider');
audio.volume = volSlider.value;
volSlider.addEventListener('input', () => { audio.volume = volSlider.value; });
document.getElementById('volIcon').addEventListener('click', () => {
  audio.muted = !audio.muted;
  document.getElementById('volIcon').textContent = audio.muted ? '🔇' : '🔊';
});

document.getElementById('btnFavPlayer').addEventListener('click', () => {
  const title = document.getElementById('playerTitle').textContent;
  const song = state.songs.find((s) => s.song_title === title);
  if (song) { toggleFav(song); renderAll(); }
});

// ── Search ────────────────────────────────────────────────────────────────
let searchTimer;
document.getElementById('searchInput').addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    renderLibrary(e.target.value.toLowerCase());
    setSection('library');
  }, 300);
});

// ── Init ──────────────────────────────────────────────────────────────────
setGreeting();
updateUserUI();
renderAll();
showAuthModal();
