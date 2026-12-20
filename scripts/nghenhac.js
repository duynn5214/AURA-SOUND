import { timBaiHatTheoId, dangXuat } from './config.js';

const params = new URLSearchParams(location.search);
const trackId = params.get('id');
const box = document.getElementById('track-detail');
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

function formatThoiGian(ms) {
  const diff = Date.now() - ms;
  const phut = Math.floor(diff / 60000);
  if (phut < 1) return 'Vừa xong';
  if (phut < 60) return `${phut} phút trước`;
  const gio = Math.floor(phut / 60);
  if (gio < 24) return `${gio} giờ trước`;
  return `${Math.floor(gio / 24)} ngày trước`;
}

function layDanhSachYeuThich() {
  return JSON.parse(localStorage.getItem('favorites') || '[]');
}

function luuDanhSachYeuThich(list) {
  localStorage.setItem('favorites', JSON.stringify(list));
}

function renderBinhLuan() {
  const listEl = document.getElementById('comment-list');
  if (!listEl || !trackId) return;

  const comments = JSON.parse(localStorage.getItem(`comments-${trackId}`) || '[]');
  if (!comments.length) {
    listEl.innerHTML = '<p class="text-sm text-[#4d4635]">Chưa có bình luận nào cho bài hát này.</p>';
    return;
  }

  listEl.innerHTML = comments.map((c) => `
    <div class="p-3.5 rounded-xl bg-[#f5f3f0] space-y-1">
      <div class="flex items-center justify-between text-xs">
        <strong class="text-[#735c00]">${c.username}</strong>
        <span class="text-[#7f7663]">${formatThoiGian(c.createdAt)}</span>
      </div>
      <p class="text-sm text-[#1b1c1a]">${c.content}</p>
    </div>
  `).join('');
}

if (!trackId) {
  box.innerHTML = '<p class="text-sm text-[#4d4635]">Không có ID bài hát. <a href="index.html" class="text-[#735c00] underline">Về trang chủ</a></p>';
} else {
  timBaiHatTheoId(trackId, (song) => {
    if (!song) {
      box.innerHTML = '<p class="text-sm text-[#4d4635]">Không tìm thấy bài hát này.</p>';
      return;
    }

    const cover = (song.artworkUrl100 || '').replace('100x100bb', '600x600bb');
    const title = song.trackName || 'Không rõ tên';
    const artist = song.artistName || 'Nghệ sĩ';
    const album = song.collectionName || '';
    const preview = song.previewUrl || '';

    document.title = `${title} — AURA SOUND`;

    const daThich = layDanhSachYeuThich().some((item) => String(item.id) === String(song.trackId));

    box.innerHTML = `
      <div class="flex flex-col sm:flex-row gap-6 items-center">
        <img src="${cover}" alt="${title}" class="w-48 h-48 rounded-xl object-cover shrink-0" />
        <div class="space-y-2 text-center sm:text-left flex-1">
          <h1 class="font-['Playfair_Display'] text-2xl sm:text-3xl font-semibold">${title}</h1>
          <p class="text-sm text-[#4d4635]">Ca sĩ: <strong>${artist}</strong></p>
          <p class="text-xs text-[#7f7663]">Album: ${album}</p>
          <div class="pt-2 flex flex-wrap gap-2 justify-center sm:justify-start">
            <button id="fav-btn" type="button" class="px-4 py-2 rounded-lg text-xs font-semibold border border-[#d0c5af]/70 ${
              daThich ? 'bg-[#d4af37] text-[#241a00]' : 'bg-[#f5f3f0] text-[#1b1c1a]'
            }">
              ${daThich ? 'Đã yêu thích' : 'Thêm yêu thích'}
            </button>
          </div>
        </div>
      </div>

      ${preview
        ? `<audio controls autoplay src="${preview}" class="w-full"></audio>`
        : '<p class="text-sm text-[#4d4635]">Bài này chưa có bản nghe thử.</p>'
      }

      <div class="pt-4 border-t border-[#d0c5af]/40 space-y-4">
        <h2 class="font-['Playfair_Display'] text-lg font-semibold">Bình luận</h2>
        <form id="comment-form" class="flex gap-2">
          <input id="comment-input" type="text" placeholder="${
            currentUser ? `Bình luận dưới tên ${currentUser.username}...` : 'Đăng nhập để bình luận...'
          }" ${currentUser ? '' : 'disabled'} class="flex-1 rounded-lg bg-[#f5f3f0] border border-[#d0c5af]/60 px-3.5 py-2 text-sm" />
          <button type="submit" ${
            currentUser ? '' : 'disabled'
          } class="px-4 py-2 rounded-lg bg-[#d4af37] text-[#241a00] font-semibold text-sm disabled:opacity-50">Gửi</button>
        </form>
        <div id="comment-list" class="space-y-2.5"></div>
      </div>
    `;

    const favBtn = document.getElementById('fav-btn');
    if (favBtn) {
      favBtn.addEventListener('click', () => {
        let favs = layDanhSachYeuThich();
        const tonTai = favs.some((item) => String(item.id) === String(song.trackId));

        if (tonTai) {
          favs = favs.filter((item) => String(item.id) !== String(song.trackId));
          favBtn.textContent = 'Thêm yêu thích';
          favBtn.className = 'px-4 py-2 rounded-lg text-xs font-semibold border border-[#d0c5af]/70 bg-[#f5f3f0] text-[#1b1c1a]';
        } else {
          favs.push({ id: song.trackId, title, artist, cover, preview });
          favBtn.textContent = 'Đã yêu thích';
          favBtn.className = 'px-4 py-2 rounded-lg text-xs font-semibold border border-[#d0c5af]/70 bg-[#d4af37] text-[#241a00]';
        }

        luuDanhSachYeuThich(favs);
      });
    }

    const commentForm = document.getElementById('comment-form');
    const commentInput = document.getElementById('comment-input');

    if (commentForm && commentInput && currentUser) {
      commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const content = commentInput.value.trim();
        if (!content) return;

        const key = `comments-${trackId}`;
        const comments = JSON.parse(localStorage.getItem(key) || '[]');
        comments.unshift({
          username: currentUser.username,
          content,
          createdAt: Date.now()
        });
        localStorage.setItem(key, JSON.stringify(comments));
        commentInput.value = '';
        renderBinhLuan();
      });
    }

    renderBinhLuan();
  });
}

window.dangXuat = dangXuat;