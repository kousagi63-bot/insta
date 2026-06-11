/* =====================================
   STACKLY APP JS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       LOADER
    ========================== */

    const loader = document.querySelector(".loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 500);

        }, 1000);

    });

    /* ==========================
       MOBILE SIDEBAR
    ========================== */

    const mobileBtn =
        document.querySelector(".mobile-menu");

    const sidebar =
        document.querySelector(".sidebar");

    if (mobileBtn) {

        mobileBtn.addEventListener("click", () => {

            sidebar.classList.toggle("active");

        });

    }

    /* ==========================
       CLOSE SIDEBAR ON MOBILE
    ========================== */

    document.addEventListener("click", (e) => {

        if (
            window.innerWidth <= 768 &&
            !sidebar.contains(e.target) &&
            !mobileBtn.contains(e.target)
        ) {

            sidebar.classList.remove("active");

        }

    });

    /* ==========================
       ACTIVE SIDEBAR MENU
    ========================== */

    const navLinks =
        document.querySelectorAll(".sidebar li");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item =>
                item.classList.remove("active")
            );

            link.classList.add("active");

        });

    });

    /* ==========================
       FOLLOW BUTTONS
    ========================== */

    const followBtns =
        document.querySelectorAll(".creator-card button");

    followBtns.forEach(btn => {

        btn.addEventListener("click", () => {

            if (btn.innerText === "Follow") {

                btn.innerText = "Following";

                btn.style.background = "#06b6d4";

            } else {

                btn.innerText = "Follow";

                btn.style.background = "#7c3aed";

            }

        });

    });

    /* ==========================
       POST LIKE SYSTEM
    ========================== */

    const postCards =
        document.querySelectorAll(".post-card");

    postCards.forEach(card => {

        card.addEventListener("dblclick", () => {

            card.style.transform =
                "scale(0.97)";

            setTimeout(() => {

                card.style.transform =
                    "scale(1)";

            }, 200);

            showToast("❤️ Post Liked");

        });

    });

    /* ==========================
       STORY CLICK EFFECT
    ========================== */

    const stories =
        document.querySelectorAll(".story");

    stories.forEach(story => {

        story.addEventListener("click", () => {

            story.style.transform =
                "scale(1.1)";

            setTimeout(() => {

                story.style.transform =
                    "scale(1)";

            }, 300);

            showToast("Story Opened");

        });

    });

    /* ==========================
       SEARCH BAR
    ========================== */

    const searchInput =
        document.querySelector(".search-box input");

    if (searchInput) {

        searchInput.addEventListener("focus", () => {

            searchInput.parentElement.style.boxShadow =
                "0 0 20px rgba(124,58,237,.5)";

        });

        searchInput.addEventListener("blur", () => {

            searchInput.parentElement.style.boxShadow =
                "none";

        });

    }

    /* ==========================
       TOP ACTION BUTTONS
    ========================== */

    const actionButtons =
        document.querySelectorAll(".top-actions button");

    actionButtons.forEach(btn => {

        btn.addEventListener("click", () => {

            btn.style.transform =
                "scale(.9)";

            setTimeout(() => {

                btn.style.transform =
                    "scale(1)";

            }, 150);

        });

    });

    /* ==========================
       HERO BUTTONS
    ========================== */

    const watchBtn =
        document.querySelector(".btn-primary");

    const learnBtn =
        document.querySelector(".btn-secondary");

    if (watchBtn) {

        watchBtn.addEventListener("click", () => {

            showToast("Opening Featured Content");

        });

    }

    if (learnBtn) {

        learnBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 700,
                behavior: "smooth"
            });

        });

    }

    /* ==========================
       REVEAL ANIMATION
    ========================== */

    const revealElements =
        document.querySelectorAll(
            ".hero,.stories,.trending,.creators,.post-card,.creator-card"
        );

    const revealObserver =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        }, {
            threshold: 0.1
        });

    revealElements.forEach(el => {

        el.style.opacity = "0";

        el.style.transform =
            "translateY(50px)";

        el.style.transition =
            "all .8s ease";

        revealObserver.observe(el);

    });

    /* ==========================
       PROFILE IMAGE CLICK
    ========================== */

    const profileImg =
        document.querySelector(".profile-mini img");

    if (profileImg) {

        profileImg.addEventListener("click", () => {

            showToast("Opening Profile");

            setTimeout(() => {

                window.location.href =
                    "profile.html";

            }, 500);

        });

    }

    /* ==========================
       KEYBOARD SHORTCUTS
    ========================== */

    document.addEventListener("keydown", (e) => {

        if (e.key === "/") {

            e.preventDefault();

            searchInput.focus();

        }

    });

    /* ==========================
       TOAST SYSTEM
    ========================== */

    function showToast(message) {

        const toast =
            document.createElement("div");

        toast.className = "stackly-toast";

        toast.innerText = message;

        document.body.appendChild(toast);

        setTimeout(() => {

            toast.classList.add("show");

        }, 100);

        setTimeout(() => {

            toast.classList.remove("show");

            setTimeout(() => {

                toast.remove();

            }, 400);

        }, 2500);

    }

    /* ==========================
       TOAST STYLE
    ========================== */

    const style =
        document.createElement("style");

    style.innerHTML = `

.stackly-toast{

position:fixed;
bottom:30px;
right:30px;

background:#7c3aed;
color:white;

padding:15px 25px;

border-radius:50px;

font-size:14px;

box-shadow:
0 10px 25px rgba(0,0,0,.3);

opacity:0;

transform:
translateY(50px);

transition:.4s;

z-index:99999;

}

.stackly-toast.show{

opacity:1;

transform:
translateY(0);

}

`;

    document.head.appendChild(style);

    /* ==========================
       AUTO HIGHLIGHT POSTS
    ========================== */

    setInterval(() => {

        const cards =
            document.querySelectorAll(".post-card");

        if (cards.length === 0) return;

        const random =
            Math.floor(
                Math.random() * cards.length
            );

        cards[random].style.boxShadow =
            "0 0 30px rgba(124,58,237,.7)";

        setTimeout(() => {

            cards[random].style.boxShadow =
                "none";

        }, 2000);

    }, 5000);

});

/* =====================================
   WINDOW RESIZE
===================================== */

window.addEventListener("resize", () => {

    const sidebar =
        document.querySelector(".sidebar");

    if (window.innerWidth > 768) {

        sidebar.classList.remove("active");

    }

});

/* =====================================
   STACKLY READY
===================================== */

console.log(`
=====================================
      STACKLY SOCIAL PLATFORM
=====================================
Frontend Initialized Successfully
=====================================
`);