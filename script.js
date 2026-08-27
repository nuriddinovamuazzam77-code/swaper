const slidesData = [
    {
        fallbackSrc: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=90",
        tag: "Futurizm & Art",
        title: "Innovatsion Dizayn",
        description: "Zamonaviy vizual san'at va yangi avlod estetikasi olamiga sho'ng'ing."
    },
    {
        fallbackSrc: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1600&q=90",
        tag: "Tabiat & Kosmos",
        title: "Chegarasiz Ufqlar",
        description: "Hayratlanarli manzaralar va tabiat makoni uyg'unligini o'rganing."
    },
    {
        fallbackSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=90",
        tag: "Texnologiyalar",
        title: "Raqamli Evolyutsiya",
        description: "Ayni paytda kelajakning interaktiv interfeyslari va ilg'or texnologiyalari."
    },
    {
        fallbackSrc: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=90",
        tag: "Minimalizm",
        title: "Toza Estetika",
        description: "Shakl va yorug'lik balansiga qaratilgan har bir detalda mukammallik."
    },
    {
    fallbackSrc: "https://plus.unsplash.com/premium_photo-1698001750653-b564b2f84ee9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "KUZ",
    title: "Salqin kuz havosi",
    description: "Sarg‘aygan barglar, mayin shamol va sokin kuz nafasi."
}

];
// ==============================
// ASOSIY ELEMENTLARNI TANLAB OLISH
// ==============================

const track = document.getElementById("swiperTrack");
const stage = document.getElementById("swiperStage");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const counterCurrent = document.getElementById("counterCurrent");
const counterTotal = document.getElementById("counterTotal");

const paginationContainer = document.getElementById("paginationContainer");
const autoplayBtn = document.getElementById("autoplayBtn");
const autoplayIcon = document.getElementById("autoplayIcon");
const ambientBg = document.getElementById("ambientBg");


// ==============================
// SLAYDER HOLATI (STATE)
// ==============================

let currentIndex = 0;
let isAutoplay = true;
let autoplayTimer = null;
let isDragging = false;
let startPosX = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID = 0;


// ==============================
// YORDAMCHI FUNKSIYA
// ==============================

// ИСПРАВЛЕНО: Добавлены кавычки для строки '0'
function padZero(num) {
    return num < 10 ? '0' + num : num;
}


// ==============================
// SLAYDERNI ISHGA TUSHIRISH (INITIALIZE)
// ==============================

function initSwiper() {
    // ИСПРАВЛЕНО: Добавлены обратные кавычки (```) для HTML-шаблона
    track.innerHTML = slidesData
        .map((slide, index) => {
            return `
                <div
                    class="swiper-slide ${index === 0 ? "active" : ""}"
                    data-index="${index}"
                >
                    <img
                        class="slide-img"
                        src="${slide.fallbackSrc}"
                        alt="${slide.title}"
                        draggable="false"
                    >
                    <div class="slide-overlay"></div>
                    <div class="slide-content">
                        <span class="slide-tag">${slide.tag}</span>
                        <h2 class="slide-title">${slide.title}</h2>
                        <p class="slide-description">${slide.description}</p>
                    </div>
                </div>
            `;
        })
        .join("");

    // ИСПРАВЛЕНО: Добавлены обратные кавычки
    paginationContainer.innerHTML = slidesData
        .map((_, index) => {
            return `
                <div
                    class="dot ${index === 0 ? "active" : ""}"
                    data-index="${index}"
                >
                    <div class="dot-fill"></div>
                </div>
            `;
        })
        .join("");

    counterTotal.textContent = padZero(slidesData.length);

    updateSwiper(0);
    startAutoplay();
}

// ==============================
// SLAYDERNI YANGILASH VA KO'RSATISH
// ==============================

function updateSwiper(index) {
    currentIndex = index;
    currentTranslate = -currentIndex * 100;
    prevTranslate = currentTranslate;

    // ИСПРАВЛЕНО: Добавлены обратные кавычки в style.transform
    track.style.transform = `translateX(${currentTranslate}%)`;

    const slides = document.querySelectorAll(".swiper-slide");

    slides.forEach((slide, idx) => {
        slide.classList.toggle("active", idx === currentIndex);
    });

    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);

        if (isAutoplay && idx === currentIndex) {
            dot.classList.add("autoplay-active");
        } else {
            dot.classList.remove("autoplay-active");
        }
    });

    counterCurrent.textContent = padZero(currentIndex + 1);

    // ORQA FON EFFEKTINI YANGILASH
    const activeSlide = slides[currentIndex];
    if (activeSlide) {
        const activeImg = activeSlide.querySelector(".slide-img");
        if (activeImg && ambientBg) {
            // ИСПРАВЛЕНО: Добавлены обратные кавычки для CSS url(...)
            ambientBg.style.backgroundImage = `url("${activeImg.src}")`;
        }
    }

    if (isAutoplay) {
        resetAutoplayTimer();
    }
}


// ==============================
// KEYINGI / OLDINGI SLAYD
// ==============================

function goToNext() {
    const nextIndex = (currentIndex + 1) % slidesData.length;
    updateSwiper(nextIndex);
}

function goToPrev() {
    const prevIndex = (currentIndex - 1 + slidesData.length) % slidesData.length;
    updateSwiper(prevIndex);
}


// ==============================
// AVTOMATIK ALMASHISH
// ==============================

function startAutoplay() {
    isAutoplay = true;
    if (autoplayBtn) autoplayBtn.classList.add("active");
    if (autoplayIcon) autoplayIcon.className = "fa-solid fa-pause";
    resetAutoplayTimer();
}

function stopAutoplay() {
    isAutoplay = false;
    if (autoplayBtn) autoplayBtn.classList.remove("active");
    if (autoplayIcon) autoplayIcon.className = "fa-solid fa-play";

    if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
    }

    const activeDot = document.querySelector(".dot.active");
    if (activeDot) {
        activeDot.classList.remove("autoplay-active");
    }
} // ИСПРАВЛЕНО: Добавлена пропущенная скобка }


// ==============================
// AVTO-TAYMERNI BOSHQARISH
// ==============================

function resetAutoplayTimer() {
    if (autoplayTimer) {
        clearInterval(autoplayTimer);
    }

    autoplayTimer = setInterval(() => {
        goToNext();
    }, 4000);
}


// ==============================
// HODISALAR (EVENT LISTENERS)
// ==============================

if (nextBtn) {
    nextBtn.addEventListener("click", () => goToNext());
}

if (prevBtn) {
    prevBtn.addEventListener("click", () => goToPrev());
}

if (paginationContainer) {
    paginationContainer.addEventListener("click", (event) => {
        const dot = event.target.closest(".dot");
        if (!dot) return;

        const index = Number(dot.dataset.index);
        updateSwiper(index);
    });
}

if (autoplayBtn) {
    autoplayBtn.addEventListener("click", () => {
        if (isAutoplay) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });
}


// ==============================
// DRAG / TOUCH HODISALARI
// ==============================

function getPositionX(event) {
    if (event.type.includes("touch")) {
        return event.touches[0].clientX;
    }
    return event.clientX;
}

function touchStart(event) {
    isDragging = true;
    startPosX = getPositionX(event);
    animationID = requestAnimationFrame(animation);

    if (stage) stage.style.cursor = "grabbing";
    if (track) track.style.transition = "none";
}

function touchMove(event) {
    if (!isDragging) return;

    const currentPosition = getPositionX(event);
    const diffX = currentPosition - startPosX;
    const stageWidth = stage ? stage.clientWidth : window.innerWidth;

    currentTranslate = prevTranslate + (diffX / stageWidth) * 100;
}

function touchEnd() {
    if (!isDragging) return;

    isDragging = false;
    cancelAnimationFrame(animationID);

    if (stage) stage.style.cursor = "grab";

    const movedBy = currentTranslate - prevTranslate;

    if (track) track.style.transition = "";

    if (movedBy < -12) {
        goToNext();
    } else if (movedBy > 12) {
        goToPrev();
    } else {
        updateSwiper(currentIndex);
    }
}

function animation() {
    if (!isDragging) return;

    // ИСПРАВЛЕНО: Добавлены обратные кавычки
    if (track) track.style.transform = `translateX(${currentTranslate}%)`;

    animationID = requestAnimationFrame(animation);
}


// ==============================
// LISTENERS DLYA SWIPER
// ==============================

if (stage) {
    stage.addEventListener("touchstart", touchStart, { passive: true });
    stage.addEventListener("touchmove", touchMove, { passive: true });
    stage.addEventListener("touchend", touchEnd);

    stage.addEventListener("mousedown", touchStart);
    stage.addEventListener("mousemove", touchMove);
    stage.addEventListener("mouseup", touchEnd);
    stage.addEventListener("mouseleave", () => {
        if (isDragging) touchEnd();
    });
}

// KLAVIATURA
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") goToNext();
    if (event.key === "ArrowLeft") goToPrev();
});


// ==============================
// DASTURNI ISHGA TUSHIRISH
// ==============================

initSwiper();