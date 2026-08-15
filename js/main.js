// ========================================
// LOADING SCREEN
// ========================================

const loadingScreen =
    document.getElementById("loading-screen");

const loadingLogo =
    document.querySelector(".loading-logo");

const hammer =
    document.getElementById("hammer");

const loadingStatus =
    document.getElementById("loadingStatus");


let loadingStep = 0;


const loadingMessages = [
    "Hazırlanıyor...",
    "Temel oluşturuluyor...",
    "Detaylar işleniyor...",
    "Son dokunuşlar...",
    "Hoş geldiniz!"
];


function hammerStrike() {

    loadingStep++;


    // Çekiç animasyonunu sıfırla

    hammer.classList.remove("hit");

    void hammer.offsetWidth;

    hammer.classList.add("hit");


    // Logo darbe efekti

    loadingLogo.classList.remove("hit-effect");

    void loadingLogo.offsetWidth;

    loadingLogo.classList.add("hit-effect");


    // Logo parçasını oluştur

    loadingLogo.classList.remove(
        "step-1",
        "step-2",
        "step-3",
        "step-4"
    );

    loadingLogo.classList.add(
        `step-${loadingStep}`
    );


    // Yazıyı değiştir

    loadingStatus.textContent =
        loadingMessages[loadingStep];


    // 4. vuruş

    if (loadingStep === 4) {

        loadingLogo.classList.add("complete");

        loadingStatus.textContent =
            loadingMessages[4];


        // Biraz bekle ve loading ekranını kapat

        setTimeout(() => {

            loadingScreen.classList.add("hide");

            document.body.classList.add(
                "page-loaded"
            );

        }, 1000);

    }

}


// ========================================
// VURUŞLARI BAŞLAT
// ========================================

window.addEventListener("load", () => {

    // İlk vuruş

    setTimeout(() => {
        hammerStrike();
    }, 600);


    // İkinci vuruş

    setTimeout(() => {
        hammerStrike();
    }, 1400);


    // Üçüncü vuruş

    setTimeout(() => {
        hammerStrike();
    }, 2200);


    // Dördüncü vuruş

    setTimeout(() => {
        hammerStrike();
    }, 3000);

});

// ========================================
// ÖZ TADİLAT - MAIN.JS
// ========================================


// ================================
// MOBİL MENÜ
// ================================

const menuToggle = document.getElementById("menuToggle");
const navbarMenu = document.getElementById("navbarMenu");

if (menuToggle && navbarMenu) {

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");

        navbarMenu.classList.toggle("open");

    });


    // Menü linkine tıklayınca menüyü kapat

    const menuLinks =
        navbarMenu.querySelectorAll("a");

    menuLinks.forEach(link => {

        link.addEventListener("click", () => {

            menuToggle.classList.remove("active");

            navbarMenu.classList.remove("open");

        });

    });

}


// ================================
// NAVBAR SCROLL EFEKTİ
// ================================

const navbar =
    document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


// ================================
// SCROLL ANİMASYONLARI
// ================================

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// ================================
// İSTATİSTİK SAYACI
// ================================

const counters =
    document.querySelectorAll("[data-target]");


let counterStarted = false;


function startCounters() {

    if (counterStarted) return;

    counterStarted = true;


    counters.forEach(counter => {

        const target =
            Number(counter.dataset.target);

        let current = 0;

        const duration = 1500;

        const increment =
            target / (duration / 16);


        function updateCounter() {

            current += increment;

            if (current < target) {

                counter.textContent =
                    Math.floor(current);

                requestAnimationFrame(
                    updateCounter
                );

            } else {

                counter.textContent = target;

            }

        }


        updateCounter();

    });

}


// Sayaç görünür olduğunda başlat

const statsSection =
    document.querySelector(".stats");


if (statsSection) {

    const statsObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        startCounters();

                        statsObserver.disconnect();

                    }

                });

            },

            {
                threshold: 0.3
            }

        );


    statsObserver.observe(statsSection);

}


// ================================
// AKTİF NAVBAR MENÜSÜ
// ================================

const sections =
    document.querySelectorAll("main section[id]");

const navLinks =
    document.querySelectorAll(".navbar-menu a");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});