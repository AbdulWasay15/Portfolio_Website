// ==========================================
// PORTFOLIO SCRIPT.JS
// ==========================================


// ==========================================
// TYPING EFFECT
// ==========================================

const words = [
    "Python Developer",
    "AI Enthusiast",
    "Flask Developer",
    "Machine Learning Student",
    "Software Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const typingElement =
        document.getElementById("typing-text");

    if (!typingElement) return;

    const currentWord =
        words[wordIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentWord.substring(
                0,
                charIndex + 1
            );

        charIndex++;

        if (
            charIndex ===
            currentWord.length
        ) {

            isDeleting = true;

            setTimeout(
                typeEffect,
                1500
            );

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(
                0,
                charIndex - 1
            );

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (
                wordIndex >=
                words.length
            ) {
                wordIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        isDeleting ? 60 : 120
    );
}


// ==========================================
// SMOOTH SCROLL
// ==========================================

document
.querySelectorAll(
    'a[href^="#"]'
)
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            const target =
                document.querySelector(
                    this.getAttribute(
                        "href"
                    )
                );

            if (target) {

                target.scrollIntoView({
                    behavior:
                        "smooth"
                });
            }
        }
    );
});


// ==========================================
// ACTIVE NAVBAR LINK
// ==========================================

const sections =
    document.querySelectorAll(
        "section"
    );

const navLinks =
    document.querySelectorAll(
        ".nav-link"
    );

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(
            section => {

                const sectionTop =
                    section.offsetTop -
                    120;

                if (
                    pageYOffset >=
                    sectionTop
                ) {

                    current =
                        section.getAttribute(
                            "id"
                        );
                }
            }
        );

        navLinks.forEach(
            link => {

                link.classList.remove(
                    "active"
                );

                if (
                    link.getAttribute(
                        "href"
                    ) ===
                    "#" + current
                ) {

                    link.classList.add(
                        "active"
                    );
                }
            }
        );
    }
);


// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

window.addEventListener(
    "scroll",
    () => {

        const navbar =
            document.querySelector(
                ".navbar"
            );

        if (
            window.scrollY > 50
        ) {

            navbar.style.background =
                "#000";

            navbar.style.boxShadow =
                "0 4px 15px rgba(0,0,0,.2)";

        } else {

            navbar.style.background =
                "#0d1117";

            navbar.style.boxShadow =
                "none";
        }
    }
);


// ==========================================
// SCROLL ANIMATION
// ==========================================

const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "show"
                        );
                    }
                }
            );
        },

        {
            threshold: 0.2
        }
    );

document
.querySelectorAll(
    ".project-card, .skill-card"
)
.forEach(el => {

    el.classList.add(
        "hidden"
    );

    observer.observe(el);
});


// ==========================================
// PROJECT CARD EFFECT
// ==========================================

document
.querySelectorAll(
    ".project-card"
)
.forEach(card => {

    card.addEventListener(
        "mouseenter",
        () => {

            card.style.transform =
                "translateY(-10px) scale(1.03)";
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0) scale(1)";
        }
    );
});


// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const topButton =
    document.createElement(
        "button"
    );

topButton.innerHTML =
    "↑";

topButton.id =
    "scrollTopBtn";

document.body.appendChild(
    topButton
);

topButton.style.position =
    "fixed";

topButton.style.bottom =
    "25px";

topButton.style.right =
    "25px";

topButton.style.width =
    "50px";

topButton.style.height =
    "50px";

topButton.style.border =
    "none";

topButton.style.borderRadius =
    "50%";

topButton.style.background =
    "#0d6efd";

topButton.style.color =
    "white";

topButton.style.fontSize =
    "22px";

topButton.style.cursor =
    "pointer";

topButton.style.display =
    "none";

topButton.style.zIndex =
    "999";

window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 300
        ) {

            topButton.style.display =
                "block";

        } else {

            topButton.style.display =
                "none";
        }
    }
);

topButton.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top: 0,
            behavior:
                "smooth"
        });
    }
);


// ==========================================
// PAGE LOADED
// ==========================================

window.onload = () => {

    console.log(
        "Portfolio Loaded Successfully"
    );

    typeEffect();
};