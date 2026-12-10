
// Automatically update copyright year
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `Copyright &copy; ${new Date().getFullYear()} Tanmay Nikam. All rights reserved.`;
}

// Add security to external links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.setAttribute("rel", "noopener noreferrer");
});

// Smooth reveal animation
const elements = document.querySelectorAll("main img, main h1, main section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

elements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});
