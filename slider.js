// slider-script.js
document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    const currentSlideElement = document.getElementById('current-slide');
    const totalSlidesElement = document.getElementById('total-slides');
    const autoplayToggle = document.getElementById('autoplay-toggle');
    const speedControl = document.getElementById('speed-control');
    const speedValue = document.getElementById('speed-value');
    const transitionControl = document.getElementById('transition-control');
    const transitionValue = document.getElementById('transition-value');
    const pauseBtn = document.getElementById('pause-btn');
    const playBtn = document.getElementById('play-btn');
    const resetBtn = document.getElementById('reset-btn');
    
    // State variables
    let currentSlide = 0;
    let totalSlides = slides.length;
    let autoplay = true;
    let slideSpeed = 3000; // milliseconds
    let transitionSpeed = 500; // milliseconds
    let autoplayInterval;
    
    // Initialize
    totalSlidesElement.textContent = totalSlides;
    updateSlideCounter();
    setTransitionSpeed();
    startAutoplay();
    
    // Set initial values for controls
    speedValue.textContent = slideSpeed;
    transitionValue.textContent = transitionSpeed;
    speedControl.value = slideSpeed;
    transitionControl.value = transitionSpeed;
    
    // Navigation functions
    function goToSlide(n) {
        currentSlide = (n + totalSlides) % totalSlides;
        updateSlider();
        updateDots();
        updateSlideCounter();
    }
    
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // Update slider position
    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 20}%)`;
    }
    
    // Update active dot
    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    // Update slide counter
    function updateSlideCounter() {
        currentSlideElement.textContent = currentSlide + 1;
    }
    
    // Set transition speed
    function setTransitionSpeed() {
        slider.style.transition = `transform ${transitionSpeed}ms ease`;
    }
    
    // Autoplay functions
    function startAutoplay() {
        if (autoplay) {
            clearInterval(autoplayInterval);
            autoplayInterval = setInterval(nextSlide, slideSpeed);
        }
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    // Event listeners
    prevBtn.addEventListener('click', () => {
        prevSlide();
        if (autoplay) {
            stopAutoplay();
            startAutoplay();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        nextSlide();
        if (autoplay) {
            stopAutoplay();
            startAutoplay();
        }
    });
    
    // Dot navigation
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            goToSlide(slideIndex);
            if (autoplay) {
                stopAutoplay();
                startAutoplay();
            }
        });
    });
    
    // Autoplay toggle
    autoplayToggle.addEventListener('change', function() {
        autoplay = this.checked;
        if (autoplay) {
            startAutoplay();
        } else {
            stopAutoplay();
        }
    });
    
    // Speed control
    speedControl.addEventListener('input', function() {
        slideSpeed = parseInt(this.value);
        speedValue.textContent = slideSpeed;
        if (autoplay) {
            stopAutoplay();
            startAutoplay();
        }
    });
    
    // Transition speed control
    transitionControl.addEventListener('input', function() {
        transitionSpeed = parseInt(this.value);
        transitionValue.textContent = transitionSpeed;
        setTransitionSpeed();
    });
    
    // Control buttons
    pauseBtn.addEventListener('click', function() {
        autoplay = false;
        autoplayToggle.checked = false;
        stopAutoplay();
    });
    
    playBtn.addEventListener('click', function() {
        autoplay = true;
        autoplayToggle.checked = true;
        startAutoplay();
    });
    
    resetBtn.addEventListener('click', function() {
        currentSlide = 0;
        updateSlider();
        updateDots();
        updateSlideCounter();
        
        // Reset controls to default
        autoplay = true;
        autoplayToggle.checked = true;
        slideSpeed = 3000;
        speedControl.value = slideSpeed;
        speedValue.textContent = slideSpeed;
        transitionSpeed = 500;
        transitionControl.value = transitionSpeed;
        transitionValue.textContent = transitionSpeed;
        
        setTransitionSpeed();
        startAutoplay();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
        
        if (autoplay) {
            stopAutoplay();
            startAutoplay();
        }
    });
    
    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    slider.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchStartX - touchEndX > swipeThreshold) {
            // Swipe left - next slide
            nextSlide();
        } else if (touchEndX - touchStartX > swipeThreshold) {
            // Swipe right - previous slide
            prevSlide();
        }
        
        if (autoplay) {
            stopAutoplay();
            startAutoplay();
        }
    }
    
    // Pause autoplay on hover
    slider.addEventListener('mouseenter', function() {
        if (autoplay) {
            stopAutoplay();
        }
    });
    
    slider.addEventListener('mouseleave', function() {
        if (autoplay) {
            startAutoplay();
        }
    });
});