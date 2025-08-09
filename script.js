const progressCircle = document.querySelectorAll(".autoplay-progress");
const progressBar = document.querySelectorAll(".autoplay-progress-bar");

const swiper = new Swiper(".swiper", {
	lazy: true,
	slidesPerView: 1,
	spaceBetween: 30,
	grabCursor: true,
	effect: "cards",
	cardsEffect: {
		slideShadows: false,
		perSlideOffset: 8,
		perSlideRotate: 2,
	},
	speed: 800,
	mousewheel: true,
	keyboard: {
		enabled: true,
	},
	autoplay: {
		delay: 5000,
		disableOnInteraction: false,
		pauseOnMouseEnter: true,
	},
	pagination: {
		el: ".swiper-pagination",
		clickable: true,
	},
	navigation: {
		nextEl: ".slider-button-next",
		prevEl: ".slider-button-prev",
	},
	on: {
		autoplayTimeLeft(s, time, progress) {
			progressCircle.forEach((progressCircle) => {
				progressCircle
					.querySelector("svg")
					.style.setProperty("--progress", 1 - progress);
			});
			progressBar.forEach((progressBar) => {
				progressBar.style.setProperty("--progress", `${(1 - progress) * 100}%`);
			});
		},
		init() {
			changeBackground(this);
			addCharacterInteractivity();
			addPageFlipSound();
		},
		slideChange() {
			changeBackground(this);
			playPageFlipSound();
		},
	},
});

function changeBackground(slide) {
	const getBackground =
		slide.slides[slide.activeIndex].getAttribute("data-bg-color");

	const getProgressColor = slide.slides[slide.activeIndex].getAttribute(
		"data-progress-color"
	);

	document.body.style.backgroundColor = `${getBackground}`;

	document.body.style.setProperty("--progress-color", `${getProgressColor}`);
	document.body.style.setProperty("--theme-color", `${getBackground}`);
  
	// Thiết lập thuộc tính data-text cho các tiêu đề
	setTimeout(() => {
		const activeSlide = slide.slides[slide.activeIndex];
		const cardTitle = activeSlide.querySelector('.card-title');
		if (cardTitle) {
			cardTitle.setAttribute('data-text', cardTitle.textContent);
		}
	}, 100);
}

// Tắt hiệu ứng vuông sáng khi hover
document.addEventListener('DOMContentLoaded', function() {
	// Xóa tất cả các hiệu ứng hover không mong muốn
	const style = document.createElement('style');
	style.textContent = `
		.cta-button::before, .cta-button::after {
			display: none !important;
		}
		.cta-button:hover::before, .cta-button:hover::after {
			display: none !important;
			transform: none !important;
		}
		.svg-wrapper::before, .svg-wrapper::after {
			display: none !important;
		}
		.card-title, .card-sub-title {
			overflow: visible !important;
			white-space: nowrap !important;
			width: auto !important;
		}
	`;
	document.head.appendChild(style);
  
	// Thiết lập thuộc tính data-text cho tiêu đề và tạo hiệu ứng ký tự
	setTimeout(() => {
		document.querySelectorAll('.card-title').forEach(title => {
			// Lưu chiều rộng ban đầu để tránh bị co giãn
			const originalWidth = title.getBoundingClientRect().width;
			
			// Thêm thuộc tính data-text
			const originalText = title.textContent.trim();
			title.setAttribute('data-text', originalText);
			
			// Tạo hiệu ứng cho từng ký tự riêng biệt
			const chars = originalText.split('');
			let html = '';
			
			chars.forEach((char, index) => {
				html += `<span style="--char-index: ${index}" class="title-char">${char === ' ' ? '&nbsp;' : char}</span>`;
			});
			
			// Gán HTML mới và giữ nguyên chiều rộng
			title.innerHTML = html;
			title.style.width = `${originalWidth}px`;
			
			// Đảm bảo không bị xuống dòng
			title.style.whiteSpace = 'nowrap';
			title.style.overflow = 'visible';
		});
		
		// Xử lý hiệu ứng glimmer nhẹ nhàng hơn
		setInterval(() => {
			const activeSlide = document.querySelector('.swiper-slide-active');
			if (activeSlide) {
				const chars = activeSlide.querySelectorAll('.title-char');
				if (chars.length > 0) {
					// Chỉ áp dụng cho 1-2 ký tự ngẫu nhiên mỗi lần
					const numCharsToHighlight = Math.floor(Math.random() * 2) + 1;
					
					for (let i = 0; i < numCharsToHighlight; i++) {
						const randomIndex = Math.floor(Math.random() * chars.length);
						chars[randomIndex].classList.add('glimmer');
						
						setTimeout(() => {
							chars[randomIndex].classList.remove('glimmer');
						}, 800);
					}
				}
			}
		}, 2000); // Khoảng thời gian dài hơn giữa các lần gây chú ý
	}, 500);
	
	// Thêm hiệu ứng tương tác cho card khi hover - giảm mức độ xoay
	document.querySelectorAll('.card').forEach(card => {
		card.addEventListener('mousemove', (e) => {
			const { left, top, width, height } = card.getBoundingClientRect();
			const x = (e.clientX - left) / width - 0.5;
			const y = (e.clientY - top) / height - 0.5;
			
			// Giảm góc xoay để tránh hiệu ứng quá mạnh
			const maxRotation = 2; // Giảm từ 5 xuống 2
			const rotationX = y * maxRotation;
			const rotationY = -x * maxRotation;
			
			// Áp dụng hiệu ứng 3D nhẹ nhàng hơn
			card.style.transform = `perspective(1000px) rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
			
			// Di chuyển bóng đổ theo chuột với biên độ nhỏ hơn
			const title = card.querySelector('.card-title');
			if (title) {
				title.style.textShadow = `${x * 5}px ${y * 5}px 10px rgba(255, 255, 255, 0.3)`;
			}
		});
		
		card.addEventListener('mouseleave', () => {
			// Trở về trạng thái ban đầu mượt mà
			card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
			
			const title = card.querySelector('.card-title');
			if (title) {
				title.style.textShadow = '';
			}
		});
	});
});

// Thêm tương tác với nhân vật SVG
function addCharacterInteractivity() {
	const svgWrappers = document.querySelectorAll('.svg-wrapper');
	
	svgWrappers.forEach(wrapper => {
		// Thêm hiệu ứng particle khi hover
		wrapper.addEventListener('mouseenter', () => {
			const particleContainer = document.createElement('div');
			particleContainer.className = 'particle-container';
			wrapper.appendChild(particleContainer);
			
			// Xác định màu sắc dựa trên slide
			let particleColor = '#FFFFFF';
			if (wrapper.closest('.slide-1')) {
				particleColor = '#FF5B79';
			} else if (wrapper.closest('.slide-3')) {
				particleColor = '#5b874b';
			}
			
			// Tạo particles
			for (let i = 0; i < 20; i++) {
				createParticle(particleContainer, particleColor);
			}
			
			// Xóa container sau khi hiệu ứng kết thúc
			setTimeout(() => {
				if (particleContainer && particleContainer.parentNode === wrapper) {
					wrapper.removeChild(particleContainer);
				}
			}, 2000);
		});
		
		// Hiệu ứng 3D
		wrapper.addEventListener('mousemove', (e) => {
			const { left, top, width, height } = wrapper.getBoundingClientRect();
			const x = (e.clientX - left) / width - 0.5;
			const y = (e.clientY - top) / height - 0.5;
			
			// Giới hạn góc xoay
			const maxRotation = 10;
			const rotationX = -y * maxRotation;
			const rotationY = x * maxRotation;
			
			// Áp dụng hiệu ứng 3D
			wrapper.style.transform = `perspective(1000px) rotateX(${rotationX}deg) rotateY(${rotationY}deg) scale(1.05)`;
			
			// Thêm hiệu ứng đổ bóng theo hướng di chuyển chuột
			const svg = wrapper.querySelector('svg');
			if (svg) {
				svg.style.filter = `drop-shadow(${x * 20}px ${y * 20}px 20px rgba(0,0,0,0.4))`;
			}
			
			// Di chuyển các phần tử trong SVG để tạo hiệu ứng chuyển động parallax
			moveElementsOnHover(wrapper, x, y);
		});
		
		// Khôi phục trạng thái ban đầu khi di chuột ra
		wrapper.addEventListener('mouseleave', () => {
			const isOdd = wrapper.closest('.slide:nth-child(odd)') !== null;
			
			if (isOdd) {
				wrapper.style.transform = 'perspective(1000px) rotateY(5deg)';
			} else {
				wrapper.style.transform = 'perspective(1000px) rotateY(-5deg)';
			}
			
			const svg = wrapper.querySelector('svg');
			if (svg) {
				svg.style.filter = 'drop-shadow(0 10px 15px rgba(0,0,0,0.3))';
			}
			
			// Reset vị trí các phần tử
			resetElementsPosition(wrapper);
		});
		
		// Thêm hiệu ứng nhấp chuột
		wrapper.addEventListener('mousedown', () => {
			wrapper.style.transform = 'perspective(1000px) scale(0.97)';
			
			// Tạo hiệu ứng sóng
			createRippleEffect(wrapper);
		});
		
		wrapper.addEventListener('mouseup', () => {
			const isOdd = wrapper.closest('.slide:nth-child(odd)') !== null;
			
			if (isOdd) {
				wrapper.style.transform = 'perspective(1000px) rotateY(5deg) scale(1)';
			} else {
				wrapper.style.transform = 'perspective(1000px) rotateY(-5deg) scale(1)';
			}
		});
	});
}

// Tạo particle
function createParticle(container, color) {
	const particle = document.createElement('div');
	particle.className = 'particle';
	particle.style.backgroundColor = color;
	
	// Vị trí random
	const x = Math.random() * 100;
	const y = Math.random() * 100;
	
	// Kích thước random
	const size = Math.floor(Math.random() * 6) + 3;
	
	// Góc và khoảng cách di chuyển random
	const angle = Math.random() * Math.PI * 2;
	const distance = Math.random() * 60 + 40;
	
	// Set style
	particle.style.width = `${size}px`;
	particle.style.height = `${size}px`;
	particle.style.left = `${x}%`;
	particle.style.top = `${y}%`;
	
	// Thêm vào container
	container.appendChild(particle);
	
	// Animation
	const duration = Math.random() * 1 + 1;
	const opacity = Math.random() * 0.5 + 0.3;
	
	// Đặt giá trị CSS và tính toán điểm đích
	const targetX = x + Math.cos(angle) * distance;
	const targetY = y + Math.sin(angle) * distance;
	
	// Animation với GSAP hoặc CSS thuần
	particle.style.transition = `all ${duration}s ease-out`;
	particle.style.opacity = opacity;
	
	setTimeout(() => {
		particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
		particle.style.opacity = '0';
	}, 10);
	
	// Xóa particle sau khi animation kết thúc
	setTimeout(() => {
		if (particle && particle.parentNode === container) {
			container.removeChild(particle);
		}
	}, duration * 1000);
}

// Di chuyển các phần tử trong SVG để tạo hiệu ứng parallax
function moveElementsOnHover(wrapper, x, y) {
	// Lấy tất cả các phần tử con trong SVG
	const movableElements = wrapper.querySelectorAll('svg circle, svg path, svg line, svg rect');
	
	movableElements.forEach((element, index) => {
		// Tạo hiệu ứng parallax khác nhau cho từng phần tử
		const depth = (index % 5 + 1) * 2; // Độ sâu ngẫu nhiên
		const moveX = x * depth;
		const moveY = y * depth;
		
		// Áp dụng transform
		element.style.transform = `translate(${moveX}px, ${moveY}px)`;
		element.style.transition = 'transform 0.2s ease-out';
	});
}

// Reset vị trí các phần tử
function resetElementsPosition(wrapper) {
	const movableElements = wrapper.querySelectorAll('svg circle, svg path, svg line, svg rect');
	
	movableElements.forEach(element => {
		element.style.transform = 'translate(0, 0)';
	});
}

// Tạo hiệu ứng sóng (ripple)
function createRippleEffect(wrapper) {
	const ripple = document.createElement('div');
	ripple.className = 'ripple';
	
	// Xác định màu sắc dựa trên slide
	if (wrapper.closest('.slide-1')) {
		ripple.style.borderColor = '#FF5B79';
	} else if (wrapper.closest('.slide-3')) {
		ripple.style.borderColor = '#5b874b';
	}
	
	wrapper.appendChild(ripple);
	
	// Xóa hiệu ứng sau khi hoàn thành
	setTimeout(() => {
		if (ripple && ripple.parentNode === wrapper) {
			wrapper.removeChild(ripple);
		}
	}, 1000);
}

// Âm thanh khi lật trang
function addPageFlipSound() {
	// Tạo audio element
	const pageFlipSound = document.createElement('audio');
	pageFlipSound.id = 'pageFlipSound';
	pageFlipSound.preload = 'auto';
	
	// Tạo nguồn âm thanh ngắn
	pageFlipSound.src = 'data:audio/mpeg;base64,SUQzBAAAAAABEVRYWFgAAAAtAAADY29tbWVudABCaWdTb3VuZEJhbmsuY29tIC8gTGFTb25vdGhlcXVlLm9yZwBURU5DAAAAHQAAA1N3aXRjaCBQbHVzIMKpIE5DSCBTb2Z0d2FyZQBUSVQyAAAABgAAAzIyMzUAVFNTRQAAAA8AAANMYXZmNTcuODMuMTAwAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
	
	document.body.appendChild(pageFlipSound);
}

// Phát âm thanh lật trang
function playPageFlipSound() {
	const sound = document.getElementById('pageFlipSound');
	if (sound) {
		sound.currentTime = 0;
		sound.play().catch(e => console.log("Audio error:", e));
	}
}

// Thêm hiệu ứng khi trang được tải
document.addEventListener('DOMContentLoaded', () => {
	setTimeout(addCharacterInteractivity, 1000);
	
	// Thêm CSS để cải thiện hiệu ứng lật trang
	const style = document.createElement('style');
	style.textContent = `
		.particle-container {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			overflow: hidden;
			pointer-events: none;
			z-index: 10;
		}
		
		.particle {
			position: absolute;
			border-radius: 50%;
			opacity: 0;
		}
		
		.ripple {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			width: 0;
			height: 0;
			border: 2px solid white;
			border-radius: 50%;
			animation: rippleEffect 1s ease-out;
			pointer-events: none;
			z-index: 10;
		}
		
		@keyframes rippleEffect {
			to {
				width: 200px;
				height: 200px;
				opacity: 0;
			}
		}
		
		/* CSS cho hiệu ứng lật trang */
		.swiper {
			overflow: hidden;
		}
		
		.swiper-slide {
			transition: all 0.5s ease;
			transform-style: preserve-3d;
			transform-origin: center;
		}
		
		.swiper-slide-active {
			z-index: 2;
		}
		
		.swiper-slide-prev,
		.swiper-slide-next {
			z-index: 1;
		}
		
		.card {
			box-shadow: 0 15px 50px rgba(0, 0, 0, 0.3);
			transition: all 0.5s ease;
		}
		
		.swiper-slide-active .card {
			box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
		}
		
		/* Animation khi slide được active */
		.swiper-slide-active .card svg,
		.swiper-slide-active .card-title,
		.swiper-slide-active .card-description,
		.swiper-slide-active .cta-button {
			animation: fadeInUp 0.8s ease forwards;
		}
		
		@keyframes fadeInUp {
			from {
				opacity: 0;
				transform: translateY(20px);
			}
			to {
				opacity: 1;
				transform: translateY(0);
			}
		}
	`;
	document.head.appendChild(style);
});