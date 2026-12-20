import { timNhacItunes, phatNhac, dungNhac, dangXuat, layLichSuNghe, xoaLichSuNghe } from './config.js';
import './footer.js';

const userBox = document.getElementById('user-box');
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

if (userBox) {
  if (currentUser) {
    userBox.innerHTML = `
      <span class="px-3 py-1.5 rounded-full bg-[#f5f3f0] border border-[#d0c5af]/50 text-xs font-semibold text-[#735c00]">
        ${currentUser.username}
      </span>
      <button id="logout-btn" type="button" class="px-3 py-1.5 rounded-full bg-white hover:bg-[#f5f3f0] border border-[#d0c5af]/60 text-xs font-medium text-[#5b5548] transition">
        Đăng xuất
      </button>
    `;
    document.getElementById('logout-btn').addEventListener('click', dangXuat);
  } else {
    userBox.innerHTML = `
      <a href="dangnhap.html" class="px-4 py-2 rounded-full bg-[#d4af37] hover:bg-[#e9c349] text-[#241a00] font-semibold text-xs transition">
        Đăng nhập
      </a>
    `;
  }
}

const nowPlayingText = document.getElementById('now-playing-text');
const stopBtn = document.getElementById('stop-btn');

if (stopBtn) {
  stopBtn.addEventListener('click', () => {
    dungNhac();
    if (nowPlayingText) {
      nowPlayingText.textContent = 'Đã dừng phát nhạc.';
    }
  });
}

const historyListEl = document.getElementById('listen-history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

function renderLichSuNghe() {
  if (!historyListEl) return;
  const items = layLichSuNghe();

  if (!items.length) {
    historyListEl.innerHTML = '<p class="text-sm text-[#5b5548] col-span-full">Chưa có bài nào được phát trong phiên này.</p>';
    return;
  }

  historyListEl.innerHTML = items.slice(0, 8).map((item) => `
    <div class="bg-white border border-[#d0c5af]/50 rounded-2xl p-3 flex items-center gap-3">
      <img src="${item.cover}" alt="${item.title}" class="w-12 h-12 rounded-xl object-cover shrink-0 bg-[#f5f3f0]" />
      <div class="min-w-0 flex-1">
        <p class="text-xs font-semibold text-[#1b1c1a] truncate">${item.title}</p>
        <p class="text-[11px] text-[#5b5548] truncate">${item.artist}</p>
      </div>
      <button
        type="button"
        class="history-play-btn px-2.5 py-1.5 rounded-lg bg-[#f5f3f0] hover:bg-[#d4af37] hover:text-[#241a00] text-xs font-semibold text-[#735c00] transition shrink-0"
        data-id="${item.id}"
        data-preview="${item.previewUrl}"
        data-title="${item.title}"
        data-artist="${item.artist}"
        data-cover="${item.cover}"
      >
        Phát
      </button>
    </div>
  `).join('');

  historyListEl.querySelectorAll('.history-play-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = {
        id: btn.dataset.id,
        title: btn.dataset.title,
        artist: btn.dataset.artist,
        cover: btn.dataset.cover,
        previewUrl: btn.dataset.preview
      };
      phatNhac(info.previewUrl, info);
      if (nowPlayingText) {
        nowPlayingText.textContent = `${info.title} — ${info.artist}`;
      }
      renderLichSuNghe();
    });
  });
}

if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener('click', () => {
    xoaLichSuNghe();
    renderLichSuNghe();
  });
}

function layAnhBia(song) {
  const url = song.artworkUrl100 || '';
  return url ? url.replace('100x100bb', '400x400bb') : '';
}

function renderDanhSach(containerId, songs) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!songs || !songs.length) {
    container.innerHTML = '<p class="text-sm text-[#5b5548] col-span-full">Chưa có bài hát nào để hiển thị.</p>';
    return;
  }

  container.innerHTML = songs.slice(0, 8).map((song) => {
    const cover = layAnhBia(song);
    const title = song.trackName || 'Không rõ tên';
    const artist = song.artistName || 'Nghệ sĩ';
    const preview = song.previewUrl || '';
    const id = song.trackId;

    return `
      <div class="aura-card">
        <div class="space-y-3">
          <a href="nghenhac.html?id=${id}" class="aura-cover-wrap block">
            <img src="${cover}" alt="${title}" loading="lazy" />
          </a>
          <div>
            <a href="nghenhac.html?id=${id}" class="font-semibold text-sm text-[#1b1c1a] hover:text-[#735c00] line-clamp-1 transition">
              ${title}
            </a>
            <p class="text-xs text-[#5b5548] line-clamp-1 mt-0.5">${artist}</p>
          </div>
        </div>

        <button
          type="button"
          class="aura-btn-gold w-full"
          data-id="${id}"
          data-cover="${cover}"
          data-preview="${preview}"
          data-title="${title}"
          data-artist="${artist}"
        >
          Nghe thử
        </button>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.aura-btn-gold').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = {
        id: btn.dataset.id,
        title: btn.dataset.title,
        artist: btn.dataset.artist,
        cover: btn.dataset.cover,
        previewUrl: btn.dataset.preview
      };
      phatNhac(info.previewUrl, info);
      if (nowPlayingText && info.previewUrl) {
        nowPlayingText.textContent = `${info.title} — ${info.artist}`;
      }
      renderLichSuNghe();
    });
  });
}

function taiNhacTheoTuKhoa(tuKhoa) {
  const listEl = document.getElementById('list-lofi');
  if (listEl) {
    listEl.innerHTML = '<p class="text-sm text-[#5b5548] col-span-full">Đang tải danh sách nhạc...</p>';
  }
  timNhacItunes(tuKhoa, (songs) => renderDanhSach('list-lofi', songs), 8);
}

const featuredTitle = document.getElementById('featured-title');
document.querySelectorAll('#mood-pills .aura-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('#mood-pills .aura-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    if (featuredTitle) {
      featuredTitle.textContent = pill.textContent.trim();
    }
    taiNhacTheoTuKhoa(pill.dataset.query);
  });
});

renderLichSuNghe();
taiNhacTheoTuKhoa('lofi chill');
timNhacItunes('nhac viet', (songs) => renderDanhSach('list-viet', songs), 8);

function ganSuKienTimKiem(formId, inputId) {
  const form = document.getElementById(formId);
  const input = document.getElementById(inputId);
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    location.href = `timkiem.html?q=${encodeURIComponent(q)}`;
  });
}

ganSuKienTimKiem('home-search-form', 'home-search-input');
ganSuKienTimKiem('home-search-form-mobile', 'home-search-input-mobile');