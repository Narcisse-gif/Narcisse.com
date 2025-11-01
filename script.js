var typed = new Typed(".text", {
    strings: ["Mobile Developer", "Web Developer", "Software Developer", "UI/UX Designer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

const links = document.querySelectorAll('.navbar a');

links.forEach(link => {
    link.addEventListener('click', (e) => {
        links.forEach(link => link.classList.remove('active'));

        e.target.classList.add('active');
    });
});





const toggleBtn = document.getElementById('toggle-btn');
    const moreText = document.getElementById('more-text');

    toggleBtn.addEventListener('click', () => {
        if (moreText.style.display === "none") {
            moreText.style.display = "inline";
            toggleBtn.textContent = "Read Less";
        } else {
            moreText.style.display = "none";
            toggleBtn.textContent = "Read More";
        }
    });


    const toggleLink = document.getElementById('toggle-link');
    const learnText = document.getElementById('learn-text');

    toggleLink.addEventListener('click', (event) => {
        event.preventDefault(); 
        if (learnText.style.display === "none") {
            learnText.style.display = "inline";
            toggleLink.textContent = "Read less";
        } else {
            learnText.style.display = "none";
            toggleLink.textContent = "Learn more";
        }
    });


    const webToggleLink = document.getElementById('web-toggle-link');
    const webMoreText = document.getElementById('web-more-text');

    webToggleLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (webMoreText.style.display === "none") {
            webMoreText.style.display = "inline";
            webToggleLink.textContent = "Read less";
        } else {
            webMoreText.style.display = "none";
            webToggleLink.textContent = "Learn more";
        }
    });


    const softwareToggleLink = document.getElementById('software-toggle-link');
    const softwareMoreText = document.getElementById('software-more-text');

    softwareToggleLink.addEventListener('click', (event) => {
        event.preventDefault(); 
        if (softwareMoreText.style.display === "none") {
            softwareMoreText.style.display = "inline";
            softwareToggleLink.textContent = "Read less";
        } else {
            softwareMoreText.style.display = "none";
            softwareToggleLink.textContent = "Learn more";
        }
    });

    const mobileToggleLink = document.getElementById('mobile-toggle-link');
    const mobileMoreText = document.getElementById('mobile-more-text');

    mobileToggleLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (mobileMoreText.style.display === "none") {
            mobileMoreText.style.display = "inline";
            mobileToggleLink.textContent = "Read less";
        } else {
            mobileMoreText.style.display = "none";
            mobileToggleLink.textContent = "Learn more";
        }
    });

    const managementToggleLink = document.getElementById('management-toggle-link');
    const managementMoreText = document.getElementById('management-more-text');

    managementToggleLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (managementMoreText.style.display === "none") {
            managementMoreText.style.display = "inline";
            managementToggleLink.textContent = "Read less";
        } else {
            managementMoreText.style.display = "none";
            managementToggleLink.textContent = "Learn more";
        }
    });

    const designToggleLink = document.getElementById('api-toggle-link');
    const designMoreText = document.getElementById('api-more-text');

    designToggleLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (designMoreText.style.display === "none") {
            designMoreText.style.display = "inline";
            designToggleLink.textContent = "Read less";
        } else {
            designMoreText.style.display = "none";
            designToggleLink.textContent = "Learn more";
        }
    });


    