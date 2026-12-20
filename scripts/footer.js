const footerHTML = `
  <footer class="border-t border-[#d0c5af]/50 bg-white/80 mt-12">
    <div class="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5b5548]">
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined text-base text-[#d4af37]">graphic_eq</span>
        <span class="font-['Playfair_Display'] text-sm font-semibold tracking-widest uppercase text-[#1b1c1a]">AURA SOUND</span>
        <span>• SPCK-Duy</span>
      </div>

      <div class="flex flex-wrap items-center gap-5 font-medium">
        <a href="index.html" class="hover:text-[#735c00] transition">Trang chủ</a>
        <a href="timkiem.html" class="hover:text-[#735c00] transition">Tìm kiếm</a>
        <a href="aboutus.html" class="hover:text-[#735c00] transition">About Us</a>
        <a href="dangnhap.html" class="hover:text-[#735c00] transition">Đăng nhập</a>
      </div>

      <p class="text-[#7f7663]">Dữ liệu nghe thử từ iTunes Search API</p>
    </div>
  </footer>
`;

const target = document.getElementById('site-footer');
if (target) {
  target.innerHTML = footerHTML;
} else {
  document.body.insertAdjacentHTML('beforeend', footerHTML);
}