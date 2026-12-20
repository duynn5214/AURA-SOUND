const HISTORY_KEY = 'aura_listen_history';

export function timNhacItunes(tuKhoa, onDone, limit = 12) {
  const cbName = 'itunesCb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  const script = document.createElement('script');

  window[cbName] = function (res) {
    delete window[cbName];
    script.remove();
    const items = (res && res.results ? res.results : []).filter(
      (item) => item.wrapperType === 'track'
    );
    onDone(items);
  };

  script.src = `https://itunes.apple.com/search?term=${encodeURIComponent(
    tuKhoa
  )}&media=music&limit=${limit}&callback=${cbName}`;
  document.body.appendChild(script);
}

export function timBaiHatTheoId(trackId, onDone) {
  const cbName = 'itunesTrackCb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  const script = document.createElement('script');

  window[cbName] = function (res) {
    delete window[cbName];
    script.remove();
    const track = res && res.results && res.results.length ? res.results[0] : null;
    onDone(track);
  };

  script.src = `https://itunes.apple.com/lookup?id=${encodeURIComponent(
    trackId
  )}&callback=${cbName}`;
  document.body.appendChild(script);
}

export function layLichSuNghe() {
  try {
    return JSON.parse(sessionStorage.getItem(HISTORY_KEY) || '[]');
  } catch {
    return [];
  }
}

export function luuLichSuNghe(baiHat) {
  if (!baiHat || !baiHat.previewUrl) return;

  const danhSachCu = layLichSuNghe().filter(
    (item) => String(item.id) !== String(baiHat.id ?? baiHat.previewUrl)
  );

  const banGhiMoi = {
    id: baiHat.id ?? baiHat.previewUrl,
    title: baiHat.title || 'Không rõ tên',
    artist: baiHat.artist || 'Nghệ sĩ',
    cover: baiHat.cover || '',
    previewUrl: baiHat.previewUrl,
    listenedAt: Date.now()
  };

  const danhSachMoi = [banGhiMoi, ...danhSachCu].slice(0, 20);
  sessionStorage.setItem(HISTORY_KEY, JSON.stringify(danhSachMoi));
}

export function xoaLichSuNghe() {
  sessionStorage.removeItem(HISTORY_KEY);
}

let currentAudio = null;

export function phatNhac(previewUrl, thongTinBai = null) {
  if (!previewUrl) {
    alert('Bài này chưa có link nghe thử.');
    return;
  }

  if (currentAudio) {
    currentAudio.pause();
  }

  currentAudio = new Audio(previewUrl);
  currentAudio.play();

  if (thongTinBai) {
    luuLichSuNghe({ ...thongTinBai, previewUrl });
  }
}

export function dungNhac() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
}

export function dangXuat() {
  localStorage.removeItem('currentUser');
  location.href = 'dangnhap.html';
}