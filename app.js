// Verify that javascript works
console.log("Working!");

// Variables
const name = "Jake Stallbaumer";
let hasDownloadedResume = false;
let downloadCount = 0;

// Incriment downloads 
function updateDownloadCount() {
    downloadCount++;

    const countElement = document.getElementById("downloadCount");
    countElement.textContent = "Downloads: " + downloadCount;
}

// Greeting Function
function showGreeting(name) {
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

// Days Until Deadline Function
function daysUntilDeadline(submissionDate) {

    // Current date
    const today = new Date();

    // Project deadline
    const deadline = new Date(submissionDate); 

    // Milliseconds difference
    const differenceInTime = deadline - today;

    const differenceInDays = Math.ceil(differenceInTime / (1000 * 60 * 60 * 24));

    return differenceInDays;
}

// Document fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Display Greeting
    const greetingElement = document.getElementById("greetingMessage");
    greetingElement.textContent = showGreeting(name);

    // Resume Button Logic
    const resumeButton = document.getElementById("resumeBtn");

    resumeButton.addEventListener("click", function () {
        // Update download count every click
        updateDownloadCount();

        if (!hasDownloadedResume) {
            alert(name + ", your resume is downloaded successfully!");
            hasDownloadedResume = true;
        }
    });

    // Calculate and Display Days Until Deadline
    const daysLeft = daysUntilDeadline("2026-4-2");

    console.log("Days remaining until project deadline:", daysLeft);

    deadlineElement.textContent = "Days remaining: " + daysLeft;
});

// Skills Array
let skillsArray = ["C & C++", "HTML & CSS", "Python"];

// Render Skills Function
function renderSkills() {
    const container = $("#skillsContainer");
    container.empty();

    skillsArray.forEach((skill, index) => {
        const skillCard = $(`
            <div class="col-12 col-md-6 col-lg-4 skill-item">
                <div class="card text-center h-100 shadow-sm border-0 hover-card">
                    <div class="card-body">
                        <h5 class="card-title skill-name" data-index="${index}">${skill}</h5>
                        <p class="card-text">User-added skill.</p>
                        <button class="btn btn-danger btn-sm delete-btn mt-2" data-index="${index}">Delete</button>
                    </div>
                </div>
            </div>
        `);

        skillCard.hide().fadeIn(300);
        container.append(skillCard);
    });
}

// Validate Skill
function validateSkill(skill, callback) {
    if (skill === "") {
        alert("Please enter a skill!");
        return;
    }

    if (skillsArray.includes(skill)) {
        alert("Skill already exists!");
        return;
    }

    callback(skill);
}

// Add Skill
$("#addSkillBtn").click(function () {
    const skill = $("#skillInput").val().trim();

    validateSkill(skill, function (validSkill) {
        skillsArray.push(validSkill);
        renderSkills();
        $("#skillInput").val("");
    });
});

// Delete Skill
$(document).on("click", ".delete-btn", function () {
    const index = $(this).data("index");

    $(this).closest(".skill-item").slideUp(300, function () {
        skillsArray.splice(index, 1);
        renderSkills();
    });
});

// Edit Skill
$(document).on("click", ".skill-name", function () {
    const index = $(this).data("index");
    const currentSkill = skillsArray[index];

    const newSkill = prompt("Edit skill:", currentSkill);

    if (newSkill && newSkill.trim() !== "") {
        if (skillsArray.includes(newSkill)) {
            alert("Skill already exists!");
            return;
        }

        skillsArray[index] = newSkill.trim();
        renderSkills();
    }
});

// Project Data Arrays
let projects = [
    {
        title: "Portfolio Website",
        description: "Personal website built with HTML, CSS, and JavaScript.",
        deadline: new Date("2026-02-01"),
        imageURL: "Website.png"
    },
    {
        title: "Battleship Game",
        description: "Simple battleship game coded in C.",
        deadline: new Date("2026-05-10"),
        imageURL: "battleship.png"
    },
    {
        title: "Yahtzee Game",
        description: "Fully functional simulation of Yahtzee in C.",
        deadline: new Date("2026-05-20"),
        imageURL: "yahtzee.png"
    },
    {
        title: "AI Study Planner",
        description: "A web app that helps students generate study schedules using AI.",
        deadline: new Date("2026-12-31"),
        imageURL: "Calendar.png"
    }
];

// Render Projects
function renderProjects() {
    const container = $("#projectsContainer");
    container.empty();

    for (let i = 0; i < projects.length; i++) {

        const project = projects[i];

        const card = $(`
            <div class="col-12 col-md-6 col-lg-4 project-item">
                <div class="card h-100">
                    <img src="${project.imageURL}" class="card-img-top" alt="${project.title}">
                    <div class="card-body">
                        <h5 class="card-title">${project.title}</h5>
                        <p class="card-text">${project.description}</p>
                        <p class="card-text">
                            <strong>Deadline:</strong> ${project.deadline.toDateString()}
                        </p>
                    </div>
                </div>
            </div>
        `);

        card.hide().fadeIn(400);
        container.append(card);
    }
}

// Sorting Projects
let ascending = true;

// Switches from accending and decending
$("#sortProjectsBtn").click(function () {

    projects.sort(function (a, b) {
        if (ascending) {
            return a.deadline - b.deadline;
        } else {
            return b.deadline - a.deadline;
        }
    });

    ascending = !ascending;

    renderProjects();
});

// Education Data
const educationData = [
    {
        institution: "Northern Arizona University",
        degree: "B.S. Computer Science",
        duration: "2025 - 2029"
    },
    {
        institution: "University of Washington",
        degree: "Masters in Computer Science",
        duration: "2029 - 2031"
    }
];

// Experience Data
const experienceData = [
    {
        company: "McDonalds",
        role: "Janitor",
        duration: "6 Months"
    },
    {
        company: "McDonalds",
        role: "Cook",
        duration: "8 Months"
    },
    {
        company: "McDonalds",
        role: "Manager",
        duration: "1 Year"
    },
    {
        company: "Microsoft",
        role: "Jr. Developer",
        duration: "2 Years"
    },
    {
        company: "Microsoft",
        role: "Sr. Developer",
        duration: "8 Years"
    }
];

const educationContainer = document.getElementById("educationTableContainer");

// Create table
const eduTable = document.createElement("table");
eduTable.className = "table table-bordered table-striped";

// Create header
eduTable.innerHTML = `
    <thead class="table-primary">
        <tr>
            <th>Institution</th>
            <th>Degree</th>
            <th>Duration</th>
        </tr>
    </thead>
`;

const eduTbody = document.createElement("tbody");

// Loop through education data
for (let i = 0; i < educationData.length; i++) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${educationData[i].institution}</td>
        <td>${educationData[i].degree}</td>
        <td>${educationData[i].duration}</td>
    `;

    eduTbody.appendChild(row);
}

// Append body to table
eduTable.appendChild(eduTbody);

// Add table to page
educationContainer.appendChild(eduTable);

const experienceContainer = document.getElementById("experienceTableContainer");

// Create table
const expTable = document.createElement("table");
expTable.className = "table table-bordered table-striped";

// Create header
expTable.innerHTML = `
    <thead class="table-primary">
        <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Duration</th>
        </tr>
    </thead>
`;

const expTbody = document.createElement("tbody");

// Loop through experience data
for (let i = 0; i < experienceData.length; i++) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${experienceData[i].company}</td>
        <td>${experienceData[i].role}</td>
        <td>${experienceData[i].duration}</td>
    `;

    expTbody.appendChild(row);
}

// Append body to table
expTable.appendChild(expTbody);

// Add table to page
experienceContainer.appendChild(expTable);

// < NAVIGATION >
// Navigation Items Array
const navItems = [
    { name: "Summary", link: "#summary" },
    { name: "Education", link: "#education" },
    { name: "Experience", link: "#experience" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" }
];

// Render Navigation Menu
function renderNavMenu() {
    const navMenu = $("#navMenu");
    navMenu.empty();

    navItems.forEach(item => {
        const navElement = $(`
            <li class="nav-item">
                <a class="nav-link" href="${item.link}">${item.name}</a>
            </li>
        `);

        navMenu.append(navElement);
    });
}

// Smooth Scrolling
function enableSmoothScroll() {
    $("#navMenu").on("click", "a", function (e) {
        e.preventDefault();

        const target = $(this).attr("href");

        $("html, body").animate(
            {
                scrollTop: $(target).offset().top - 70
            },
            100
        );
    });
}

// Initialize
$(document).ready(function () {
    renderSkills();
    renderProjects();
    renderNavMenu();
    enableSmoothScroll();
});

// KEYBOARD INPUTS
// Keyboard Events for Skill Input
$("#skillInput").on("keydown", function (event) {

    // ENTER key adds the skill
    if (event.key === "Enter") {
        event.preventDefault();

        const skill = $("#skillInput").val().trim();

        handleEnterKey(skill, function (validSkill) {
            skillsArray.push(validSkill);
            renderSkills();
            $("#skillInput").val("");
        });
    }

    // ESCAPE key clears the input
    if (event.key === "Escape") {
        handleEscapeKey(function () {
            $("#skillInput").val("");
        });
    }
});

// Callback for Enter Key
function handleEnterKey(skill, callback) {
    validateSkill(skill, function (validSkill) {
        callback(validSkill);
    });
}

// Callback for Escape Key
function handleEscapeKey(callback) {
    callback();
}