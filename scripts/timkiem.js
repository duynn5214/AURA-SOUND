import { timNhacItunes, phatNhac } from './config.js';

const params = new URLSearchParams(location.search);
const tuKhoaBanDau = (params.get('q') || '').trim();

const form = document.getElementById('search-page-form');
const input = document.getElementById('search-page-input');
const heading = document.getElementById('search-heading');
const container = document.getElementById('search-results');

function layAnhBia(song) {
  const url = song.artworkUrl100 || '';
  return url ? url.replace('100x100bb', '400x400bb') : '';
}

function chayTimKiem(tuKhoa) {
  if (!tuKhoa) {
    heading.textContent = 'Nhập từ khóa để tìm bài hát';
    container.innerHTML = '';
    return;
  }

  heading.textContent = `Kết quả cho "${tuKhoa}"`;
  container.innerHTML = '<p class="text-sm text-[#4d4635] col-span-full">Đang tìm nhạc...</p>';

  timNhacItunes(tuKhoa, (songs) => {
    if (!songs.length) {
      container.innerHTML = '<p class="text-sm text-[#4d4635] col-span-full">Không tìm thấy bài hát nào.</p>';
      return;
    }

    container.innerHTML = songs.slice(0, 12).map((song) => {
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
              <a href="nghenhac.html?id=${id}" class="font-semibold text-sm text-[#1b1c1a] hover:text-[#735c00] line-clamp-1">
                ${title}
              </a>
              <p class="text-xs text-[#4d4635] line-clamp-1 mt-0.5">${artist}</p>
            </div>
          </div>

          <div class="flex gap-2">
            <button type="button" class="aura-btn-gold flex-1" data-preview="${preview}">Nghe thử</button>
            <a href="nghenhac.html?id=${id}" class="px-3 py-2 rounded-[10px] bg-[#f5f3f0] text-xs font-medium flex items-center text-[#1b1c1a]">Chi tiết</a>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.aura-btn-gold').forEach((btn) => {
      btn.addEventListener('click', () => {
        phatNhac(btn.dataset.preview);
      });
    });
  }, 12);
}

if (input) {
  input.value = tuKhoaBanDau;
}

if (tuKhoaBanDau) {
  chayTimKiem(tuKhoaBanDau);
}

if (form && input) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    history.replaceState(null, '', `timkiem.html?q=${encodeURIComponent(q)}`);
    chayTimKiem(q);
  });
}