console.log("Hello World!");

const ownerName = "Sophie Murphy"
let hasDownloadResume = false;
const resume = document.querySelector(".btn.btn-primary");
resume.addEventListener("click", () => { console.log("Your resume is downloaded successfully!" ) })
if (resumeBtn) {
    resumeBtn.addEventListener("click", () => {
        updateDownloadCount();

        if (!hasDownloadedResume) {
            hasDownloadedResume = true;
            setTimeout(() => {
                alert("Your resume is downloaded successfully!");
            }, 2000);
        }
    });
}
function showGreeting(name) {
    const hour = new Date().getHours();
    let timeGreeting;

    if (hour < 12) {
        timeGreeting = "Good morning";
    } else if (hour < 18) {
        timeGreeting = "Good afternoon";
    } else {
        timeGreeting = "Good evening";
    }
    
    return timeGreeting + ", my name is " + name + "! Welcome to my portfolio!";
}
function daysUntilDeadline(deadlineDate) {
    const now = new Date();
    const deadline = new Date(deadlineDate);
    const diffMs = deadline - now;
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}
const greetingEl = document.getElementById("greeting");
    greetingEl.textContent = showGreeting(ownerName);

const daysLeftEl = document.getElementById("daysLeft");
    const daysLeft = daysUntilDeadline("2026-05-06");
    console.log("Days until deadline:", daysLeft);
    daysLeftEl.textContent = daysLeft;

    function updateDownloadCount() {
    downloadCount++;

    const downloadCountEl = document.getElementById("downloadCount");
    downloadCountEl.textContent = "Downloads: " + downloadCount;
}

const greetingEl = document.getElementById("greeting");
    greetingEl.textContent = showGreeting(ownerName);

const skillInput = document.getElementById("skillInput");
const addSkillBtn = document.getElementById("addSkillBtn");
const technicalSkillsList = document.getElementById("technicalSkillsList");

addSkillBtn.addEventListener("click", () => {
    const newSkill = skillInput.value.trim();

    if (newSkill !== "") {
        const li = document.createElement("li");
        li.textContent = newSkill;
        technicalSkillsList.appendChild(li);
        skillInput.value = "";
    }
});

const projectTitles = [
    "The Divine and The Courageous",
    "Afterlife"
];

const projectDescriptions = [
    "The Divine and The Courageous is a story about Knights and Angels in a fantasy setting in the early sixteen hundreds",
    "Afterlife is a retelling of the Bible, Dante's Inferno, and Paradise lost. This retelling is done through illustrations and story writing done by me.",
    

const projectDeadlines = [
    "2028-05-10",
    "2028-05-10"
];  

const educationData = [
    {
        school: "Eastmark High School",
        degree: "High school diploma",
        dates: "2020-2024"
    },
];

const experienceData = [
    {
        company: "Sadec Bistro",
        position: "Waitress",
        dates: "2023-2024"
    }
    
    {
        company: "Queen Creek School District",
        position: "Child Care taker",
        dates: "Jan 2024- May 2024"
    }
    {
        company: "Eastmark High School",
        position: "Swim Coach",
        dates: "2023-2024"
    }
];

const projectsContainer = document.getElementById("projectsContainer");

for (let i = 0; i < projectTitles.length; i++) {

    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    const card = document.createElement("div");
    card.className = "card h-100 shadow-sm hover-lift";

    card.setAttribute("role", "button");
    card.setAttribute("data-bs-toggle", "modal");
    card.setAttribute("data-bs-target", "#proj" + (i + 1) + "Modal");

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const title = document.createElement("h3");
    title.className = "h5 card-title";
    title.textContent = projectTitles[i];

    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent = projectDescriptions[i];

    const deadline = document.createElement("p");
    deadline.className = "mb-0";
    deadline.innerHTML =
        "<span class='fw-semibold'>Deadline:</span> " + projectDeadlines[i];

    const today = new Date();
    const projectDeadline = new Date(projectDeadlines[i]);
    let statusText = "";

    if (projectDeadline > today) {
        statusText = "Ongoing";
    } else if (projectDeadline < today) {
        statusText = "Completed";
    } else if (projectDeadline === today) {
        statusText = "Ongoing";
    }

    const status = document.createElement("p");
    status.className = "mb-0 mt-2";
    status.innerHTML =
        "<span class='fw-semibold'>Status:</span> " + statusText;

    cardBody.appendChild(title);
    cardBody.appendChild(description);
    cardBody.appendChild(deadline);
    cardBody.appendChild(status);

    card.appendChild(cardBody);
    col.appendChild(card);
    projectsContainer.appendChild(col);

}

const educationTable = document.getElementById("educationTable");

for (let i = 0; i < educationData.length; i++) {

    const row = document.createElement("tr");

    const schoolCell = document.createElement("td");
    schoolCell.textContent = educationData[i].school;

    const programCell = document.createElement("td");
    programCell.textContent = educationData[i].program;

    const datesCell = document.createElement("td");
    datesCell.textContent = educationData[i].dates;

    row.appendChild(schoolCell);
    row.appendChild(programCell);
    row.appendChild(datesCell);

    educationTable.appendChild(row);
}

const experienceTable = document.getElementById("experienceTable");

for (let i = 0; i < experienceData.length; i++) {

    const row = document.createElement("tr");

    const roleCell = document.createElement("td");
    roleCell.textContent = experienceData[i].role;

    const companyCell = document.createElement("td");
    companyCell.textContent = experienceData[i].company;

    const datesCell = document.createElement("td");
    datesCell.textContent = experienceData[i].dates;

    row.appendChild(roleCell);
    row.appendChild(companyCell);
    row.appendChild(datesCell);

    experienceTable.appendChild(row);
}

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

});

const fontSizeControl = document.getElementById("fontSizeControl");

fontSizeControl.addEventListener("input", () => {

    document.body.style.fontSize = fontSizeControl.value + "px";

});

const bgColorPicker = document.getElementById("bgColorPicker");

bgColorPicker.addEventListener("input", () => {

    document.body.style.backgroundColor = bgColorPicker.value;

});
