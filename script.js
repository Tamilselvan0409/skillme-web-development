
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
        tags: ["React", "TypeScript", "Supabase", "Gemini AI"],
        categories: ["AI & ML"],
        link: "https://my-nyxora-ai.netlify.app/"
    },
    {
        title: "Smart Garbage Monitoring System",
        description: "IoT-based waste monitoring system using sensors and ESP32.",
        tags: ["ESP32", "IoT", "GPS", "Sensors"],
        categories: ["IoT"],
        link: "https://iot-smart-garbage-monitoring-system.onrender.com/"
    },
    {
        title: "Employee Management System",
        description: "A web application for managing employee information.",
        tags: ["Python", "HTML", "CSS", "JavaScript"],
        categories: ["Web Application"],
        link: "https://employee-management-system-b49x.onrender.com/"
    },
    {
        title: "VOYARA AI Travel Assistant",
        description: "AI-powered travel planning and assistance application.",
        tags: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
        categories: ["AI & ML"],
        link: "https://voyara-ai-travel-assistant.onrender.com/"
    },
    {
        title: "Rice ERP System",
        description: "An ERP concept for managing customers, balances and stock.",
        tags: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "SQL"],
        categories: ["ERP"],
        link: "#"
    },
    {
        title: "ReviewShield AI",
        description: "AI-based system that detects suspicious online reviews.",
        tags: ["React", "Python", "FastAPI", "Machine Learning"],
        categories: ["AI & ML"],
        link: "https://fake-review-detection-frontend.vercel.app/"
    },
    {
        title: "SPOTBOYZ",
        description: "A web application project.",
        tags: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
        categories: ["Web Application"],
        link: "#"
    }
];


// 3. Display Project Cards
const container = document.getElementById("projects-container");

function renderProjects(filter = "all") {

    const filteredProjects = projects.filter(function (project) {
        return filter === "all" || project.categories.includes(filter);
    });

    container.innerHTML = filteredProjects.map(function (project) {

        const tags = project.tags.map(function (tag) {
            return `<span>${tag}</span>`;
        }).join("");

        const projectLink = project.link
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
