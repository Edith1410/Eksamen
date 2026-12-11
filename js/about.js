const sections = document.querySelectorAll(
    "#founder, #fragma, #inspiration"
);

const navLinks = document.querySelectorAll(
    '.navigation a[href^="#"]'
);

function updateActiveLink() {
    let currentSection = "";

    const headerHeight = document.querySelector(".main-header").offsetHeight;
    const scrollPosition = window.scrollY + headerHeight + 100;

    sections.forEach(section => {
        if (scrollPosition >= section.offsetTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);

updateActiveLink();