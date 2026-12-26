
// 1. Mobile Navigation
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("primary-nav");

menuToggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

const closeMenuButton = document.getElementById("close-menu");

closeMenuButton.addEventListener("click", function () {
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
});

// Close menu after clicking a navigation link
const navLinks = nav.querySelectorAll("a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// 2. Project Data
const projects = [
    {
        title: "CareerPilot AI (Nyxora)",
        description: "AI-powered career guidance and placement preparation platform.",
        tags: ["React", "TypeScript", "Supabase", "Gemini AI", "AI & ML"],
        link: "https://my-nyxora-ai.netlify.app/"
    },
    {
        title: "Smart Garbage Monitoring System",
        description: "IoT-based waste monitoring system using sensors and ESP32.",
        tags: ["ESP32", "IoT", "GPS", "Sensors"],
        link: "https://iot-smart-garbage-monitoring-system.onrender.com/"
    },
    {
        title: "Employee Management System",
        description: "A web application for managing employee information.",
        tags: ["Python", "HTML", "CSS", "JavaScript", "Web Application"],
        link: "https://employee-management-system-b49x.onrender.com/"
    },
    {
        title: "VOYARA AI Travel Assistant",
        description: "AI-powered travel planning and assistance application.",
        tags: ["Python", "Flask", "HTML", "CSS", "JavaScript", "AI &ML"],
        link: "https://voyara-ai-travel-assistant.onrender.com/"
    },
    {
        title: "Rice ERP System",
        description: "An ERP concept for managing customers, balances and stock.",
        tags: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "SQL", "ERP"],
        link: "#"
    },
    {
        title: "ReviewShield AI",
        description: "AI-based system that detects suspicious online reviews.",
        tags: ["React", "Python", "FastAPI", "Machine Learning", "AI & ML"],
        link: "https://fake-review-detection-frontend.vercel.app/"
    },
    {
        title: "SPOTBOYZ",
        description: "A web application project.",
        tags: ["Python", "Flask", "HTML", "CSS", "JavaScript", "Web Application"],
        link: "#"
    }
];


// 3. Display Project Cards
const container = document.getElementById("projects-container");

function renderProjects(filter = "All") {

    const filteredProjects = projects.filter(function (project) {

        return filter === "All" || project.tags.includes(filter);

    });

    container.innerHTML = filteredProjects.map(function (project) {

        const tags = project.tags.map(function (tag) {
            return `<span>${tag}</span>`;
        }).join("");

        const projectLink = project.link && project.link !== "#"
            ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer">View Project</a>`
            : "";

        return `
            <div class="card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="tech-tags">${tags}</div>
                <div class="project-divider"></div>
                ${projectLink}
            </div>
        `;

    }).join("");

}


// 4. Project Filters
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter = button.dataset.filter;

        renderProjects(selectedFilter);

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });

});


// 5. Display All Projects Initially
renderProjects();

const githubUsername = "Tamilselvan0409";
const githubReposContainer = document.getElementById("github-repos-container");

async function loadRepos() {
    const apiURL = `https://api.github.com/users/${githubUsername}/repos`;

    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Unable to fetch repositories");
        }

        const repos = await response.json();

        githubReposContainer.innerHTML = "";

        repos.forEach(repo => {
            const repoCard = document.createElement("div");

            repoCard.classList.add("repo-card");

            repoCard.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description available."}</p>
        <p>Language: ${repo.language || "Not specified"}</p>
        <p>⭐ ${repo.stargazers_count} Stars</p>
        <hr>
        <a href="${repo.html_url}" target="_blank">View Repository →</a>
    `;

            githubReposContainer.appendChild(repoCard);
        });

    } catch (error) {
        console.error(error);
        githubReposContainer.innerHTML = "<p>Unable to load repositories. Please try again later.</p>";
    }
}

loadRepos();

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    } else {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    }
});

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "🌙";
} else {
    themeToggle.textContent = "☀️";
}


// 6. Contact Form Validation and Submission

const contactForm = document.querySelector("#Contact form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

contactForm.noValidate = true;

const formStatus = document.createElement("p");
formStatus.className = "form-success";
formStatus.setAttribute("role", "status");
formStatus.setAttribute("aria-live", "polite");
contactForm.appendChild(formStatus);

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    document.querySelectorAll(".error-message").forEach(error => error.remove());

    formStatus.textContent = "";

    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        input.removeAttribute("aria-invalid");
    });

    let isValid = true;

    function showError(input, message) {
        const error = document.createElement("span");
        error.className = "error-message";
        error.textContent = message;
        error.setAttribute("role", "alert");

        input.setAttribute("aria-invalid", "true");
        input.insertAdjacentElement("afterend", error);

        isValid = false;
    }

    if (nameInput.value.trim() === "") {
        showError(nameInput, "Please enter your name.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {
        showError(emailInput, "Please enter your email.");
    } else if (!emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, "Please enter a valid email address.");
    }

    if (subjectInput.value.trim() === "") {
        showError(subjectInput, "Please enter a subject.");
    }

    if (messageInput.value.trim().length < 20) {
        showError(messageInput, "Message must contain at least 20 characters.");
    }

    if (!isValid) {
        return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    formStatus.textContent = "Sending your message...";

    try {
        const response = await fetch(
            "https://formsubmit.co/ajax/stamilselvan090@gmail.com",
            {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            }
        );

        const result = await response.json();
        console.log("FormSubmit response:", response.status, result);
        
        if (!response.ok || result.success !== "true" && result.success !== true) {
            throw new Error("Message submission failed.");
        }

        contactForm.reset();
        formStatus.textContent = "Thank you! Your message has been sent successfully.";

    } catch (error) {
        formStatus.textContent = "Unable to send your message. Please try again.";
        console.error("Form submission error:", error);

    } finally {
        submitButton.disabled = false;
    }
});
