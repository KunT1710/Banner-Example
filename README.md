# KUNT-BANNER SỬ DỤNG SWIPER

Dự án giới thiệu các nhân vật công nghệ dưới dạng **thẻ trượt (swiper)** kèm hiệu ứng SVG động.

## 1. Phù thủy công nghệ - TECH WITCH X-7
- **Mô tả**: Phù thủy kỹ thuật số kết hợp ma thuật cổ đại với công nghệ tiên tiến.
- **Khả năng**:
  - Điều khiển dữ liệu.
  - Biến code thành câu thần chú.
  - Tạo giải pháp ma thuật cho mọi vấn đề kỹ thuật.
- **Màu chủ đạo**: Hồng (#FF5B79) trên nền tím đậm (#411a29).
- **Hiệu ứng SVG**:
  - Vòng tròn ma thuật động.
  - Gậy phép phát sáng.
  - Các ngôi sao nhấp nháy.

---

## 2. Robot tiên tiến - QUANTUM BOT
- **Mô tả**: Robot AI với khả năng xử lý lượng tử, tư duy độc lập và học hỏi không ngừng.
- **Ứng dụng**:
  - Hỗ trợ con người trong nhiệm vụ phức tạp.
  - Tham gia công việc nguy hiểm thay con người.
- **Màu chủ đạo**: Xanh cyan (#41e0fd) trên nền xanh đậm (#0f3460).
- **Hiệu ứng SVG**:
  - Đèn mắt nhấp nháy.
  - Ánh sáng lõi năng lượng.
  - Các chi tiết bảng mạch.

---

## 3. Sinh vật ngoài hành tinh - GREEN GUARDIAN
- **Mô tả**: Sinh vật điều khiển thực vật và năng lượng tự nhiên, đến từ hành tinh xa xôi.
- **Sứ mệnh**:
  - Phục hồi hệ sinh thái bị hủy hoại.
  - Bảo vệ thiên nhiên.
- **Màu chủ đạo**: Xanh lá (#5b874b) trên nền xanh đậm (#0C3720).
- **Hiệu ứng SVG**:
  - Cánh rồng vẫy động.
  - Đuôi di chuyển.
  - Mắt rồng nhấp nháy.

---

## 4. Nhân vật ẩn danh (Hình minh họa phức tạp)
- **Mô tả**: Nhân vật với nhiều lớp hiệu ứng gradient, glow và filter SVG.
- **Chi tiết**:
  - Hiệu ứng ánh sáng đa tầng.
  - Các chi tiết 3D giả lập bằng filter.
  - Màu sắc phối hợp vàng, cam, xanh.

# Hướng Dẫn Sử Dụng Swiper

Swiper là một thư viện JavaScript mạnh mẽ để tạo các slider/carousel mượt mà, hỗ trợ cảm ứng và đa nền tảng.

---

## 1. Giới thiệu về Swiper

- Là thư viện slider nhẹ, có hiệu ứng chuyển động mượt mà.
- Hỗ trợ cảm ứng (touch) trên thiết bị di động.
- Có nhiều hiệu ứng chuyển slide: slide, fade, cube, coverflow, flip.
- Tương thích với các framework như React, Vue, Angular, hoặc sử dụng thuần HTML/JS.

---

## 2. Cài đặt

Bạn có thể dùng CDN để nhúng trực tiếp hoặc cài qua npm/yarn.

### Cách 1: Nhúng CDN

```html
<!-- CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />

<!-- JS -->
<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
```
### Cách 2: Cài đặt qua npm
```
npm install swiper
```
## 3. Cấu trúc HTML cơ bản
```html
<div class="swiper">
  <div class="swiper-wrapper">
    <div class="swiper-slide">Slide 1</div>
    <div class="swiper-slide">Slide 2</div>
    <div class="swiper-slide">Slide 3</div>
  </div>

  <!-- Pagination -->
  <div class="swiper-pagination"></div>

  <!-- Navigation buttons -->
  <div class="swiper-button-next"></div>
  <div class="swiper-button-prev"></div>
</div>
```
## 4. Khởi tạo Swiper bằng JavaScript
```javascript
const swiper = new Swiper('.swiper', {
  loop: true, // bật chế độ lặp lại
  pagination: {
    el: '.swiper-pagination',
    clickable: true, // cho phép click vào pagination
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  autoplay: {
    delay: 3000, // tự động chuyển slide sau 3 giây
    disableOnInteraction: false,
  },
  effect: 'slide', // hiệu ứng chuyển slide (có thể dùng fade, cube, flip...)
  speed: 600, // tốc độ chuyển slide (ms)
});
```
## 5. Mọi tài liệu tham khảo xin hãy truy cập trang chủ
### Tài liệu tham khảo

- [Trang chủ Swiper](https://swiperjs.com) - Trang chính thức với tài liệu và demo.
- [API Swiper](https://swiperjs.com/swiper-api) - Tham khảo chi tiết các tùy chọn và phương thức.
- [Hướng dẫn Markdown](https://www.markdownguide.org/basic-syntax/) - Tài liệu căn bản về Markdown.
