document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector("main");
    const navLinks = document.querySelectorAll("nav a");

    // Function to load content with slide animation
    function loadPage(url) {
        main.classList.add("slide-out");

        setTimeout(() => {
            fetch(url)
                .then(res => res.text())
                .then(html => {
                    // Extract main content from loaded page
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(html, "text/html");
                    const newMain = doc.querySelector("main").innerHTML;

                    main.innerHTML = newMain;
                    main.classList.remove("slide-out");
                    main.classList.add("slide-in");

                    setTimeout(() => main.classList.remove("slide-in"), 500);
                })
                .catch(err => console.error("Error loading page:", err));
        }, 300);
    }

    // Attach event listeners to nav links
    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const url = link.getAttribute("href");
            loadPage(url);
            history.pushState(null, "", url); // Update browser address
        });
    });

    // Handle browser back/forward
    window.addEventListener("popstate", () => {
        loadPage(location.pathname);
    });
});
