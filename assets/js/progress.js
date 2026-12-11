
// Laboratory Work 12 - Applying JavaScript Functions

document.addEventListener("DOMContentLoaded", function () {

  // 1. Initial skills stored in an array of objects

  const initialSkills = [
    { id: 1, name: "Python Programming", status: "Planned", xp: 40 },
    { id: 2, name: "Machine Learning", status: "Planned", xp: 30 },
    { id: 3, name: "C++ Programming", status: "In Progress", xp: 60 },
    { id: 4, name: "Web Development", status: "In Progress", xp: 50 },
    { id: 5, name: "Data Structures", status: "In Progress", xp: 40 },
    { id: 6, name: "HTML and CSS", status: "Completed", xp: 50 },
    { id: 7, name: "MATLAB", status: "Completed", xp: 40 },
    { id: 8, name: "Problem Solving", status: "Completed", xp: 40 }
  ];

  const statuses = ["Planned", "In Progress", "Completed"];
  const storageKey = "yasminLW12Skills";

  // 2. Get HTML elements

  const plannedContainer = document.getElementById("plannedSkills");
  const inProgressContainer = document.getElementById("inProgressSkills");
  const completedContainer = document.getElementById("completedSkillsList");

  const totalXpElement = document.getElementById("totalXp");
  const levelElement = document.getElementById("currentLevel");
  const rankElement = document.getElementById("currentRank");

  const progressText = document.getElementById("xpProgressText");
  const progressFill = document.getElementById("xpProgressFill");
  const progressMessage = document.getElementById("progressMessage");
  const progressBar = document.querySelector(".xp-progress-bar");

  const totalSkillsElement = document.getElementById("totalSkills");
  const completedSkillsElement = document.getElementById("completedSkills");
  const completionRateElement = document.getElementById("completionRate");

  // Stop if the required HTML elements are missing

  if (
    !plannedContainer ||
    !inProgressContainer ||
    !completedContainer ||
    !totalXpElement ||
    !levelElement ||
    !rankElement ||
    !progressText ||
    !progressFill ||
    !progressMessage ||
    !totalSkillsElement ||
    !completedSkillsElement ||
    !completionRateElement
  ) {
    console.error("Laboratory Work 12: Required HTML elements were not found.");
    return;
  }

  // 3. Load saved skill statuses from Local Storage

  function loadSkillsFromStorage() {
    try {
      const savedData = localStorage.getItem(storageKey);

      if (!savedData) {
        return initialSkills.map(skill => ({ ...skill }));
      }

      const savedStatuses = JSON.parse(savedData);

      if (!Array.isArray(savedStatuses)) {
        return initialSkills.map(skill => ({ ...skill }));
      }

      return initialSkills.map(skill => {
        const savedSkill = savedStatuses.find(item => item.id === skill.id);

        if (savedSkill && statuses.includes(savedSkill.status)) {
          return { ...skill, status: savedSkill.status };
        }

        return { ...skill };
      });

    } catch (error) {
      console.error("Could not load saved skills:", error);
      return initialSkills.map(skill => ({ ...skill }));
    }
  }

  let skills = loadSkillsFromStorage();

  // 4. Save current skill statuses to Local Storage

  function saveSkillsToStorage() {
    try {
      const dataToSave = skills.map(skill => ({
        id: skill.id,
        status: skill.status
      }));

      localStorage.setItem(storageKey, JSON.stringify(dataToSave));

    } catch (error) {
      console.error("Could not save skills:", error);
    }
  }

  // 5. Create one skill card dynamically

  function createSkillCard(skill) {
    const card = document.createElement("div");
    card.className = "skill-card";

    const name = document.createElement("h4");
    name.textContent = skill.name;

    const status = document.createElement("span");
    status.className = "skill-status";
    status.textContent = skill.status;

    const experience = document.createElement("p");
    experience.textContent = skill.xp + " XP";

    const label = document.createElement("label");
    label.className = "skill-status-control-label";
    label.textContent = "Change status:";

    const select = document.createElement("select");
    select.className = "skill-status-select";
    select.setAttribute("aria-label", "Change status for " + skill.name);

    statuses.forEach(function (statusName) {
      const option = document.createElement("option");
      option.value = statusName;
      option.textContent = statusName;
      select.appendChild(option);
    });

    select.value = skill.status;

    label.appendChild(select);

    select.addEventListener("change", function () {
      handleStatusChange(skill.id, select.value);
    });

    card.appendChild(name);
    card.appendChild(status);
    card.appendChild(experience);
    card.appendChild(label);

    return card;
  }

  // 6. Render all skill cards in their categories

  function renderSkillCards() {
    plannedContainer.replaceChildren();
    inProgressContainer.replaceChildren();
    completedContainer.replaceChildren();

    skills.forEach(function (skill) {
      const card = createSkillCard(skill);

      if (skill.status === "Planned") {
        plannedContainer.appendChild(card);
      } else if (skill.status === "In Progress") {
        inProgressContainer.appendChild(card);
      } else if (skill.status === "Completed") {
        completedContainer.appendChild(card);
      }
    });
  }

  // 7. Calculate XP, level, rank and statistics

  function updateProgressInformation() {

    const completedSkills = skills.filter(function (skill) {
      return skill.status === "Completed";
    });

    const totalXP = completedSkills.reduce(function (sum, skill) {
      return sum + skill.xp;
    }, 0);

    let level;
    let rank;
    let levelStart;
    let nextLevelXP;
    let message;

    if (totalXP < 50) {
      level = 1;
      rank = "Beginner";
      levelStart = 0;
      nextLevelXP = 50;
      message = "You are working toward Level 2!";
    } else if (totalXP < 150) {
      level = 2;
      rank = "Trainee";
      levelStart = 50;
      nextLevelXP = 150;
      message = "Keep learning to reach Level 3!";
    } else if (totalXP < 300) {
      level = 3;
      rank = "Specialist";
      levelStart = 150;
      nextLevelXP = 300;
      message = "You are getting closer to Professional level!";
    } else {
      level = 4;
      rank = "Professional";
      levelStart = 300;
      nextLevelXP = 300;
      message = "Congratulations! You have reached the Professional level.";
    }

    // Calculate progress within the current level

    let percentage;
    let progressValue;

    if (level === 4) {
      percentage = 100;
      progressValue = "Maximum";
    } else {
      const levelRange = nextLevelXP - levelStart;
      const currentLevelXP = totalXP - levelStart;

      percentage = (currentLevelXP / levelRange) * 100;
      progressValue = currentLevelXP + " / " + levelRange + " XP";
    }

    // Update XP and level information

    totalXpElement.textContent = totalXP;
    levelElement.textContent = "Level " + level;
    rankElement.textContent = rank;

    progressText.textContent = level === 4
      ? totalXP + " XP — Maximum level reached"
      : progressValue + " toward Level " + (level + 1);

    progressFill.style.width = percentage + "%";

    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", Math.round(percentage));
    }

    progressMessage.textContent = message;

    // Update skill statistics

    const totalSkills = skills.length;
    const completedCount = completedSkills.length;
    const completionPercentage = (completedCount / totalSkills) * 100;

    totalSkillsElement.textContent = totalSkills;
    completedSkillsElement.textContent = completedCount;
    completionRateElement.textContent = completionPercentage.toFixed(1) + "%";
  }

  // 8. Handle skill status changes

  function handleStatusChange(skillId, newStatus) {
    const skill = skills.find(function (item) {
      return item.id === skillId;
    });

    if (!skill || !statuses.includes(newStatus)) {
      return;
    }

    skill.status = newStatus;

    // Save changes and update the whole module

    saveSkillsToStorage();
    renderSkillCards();
    updateProgressInformation();
  }

  // 9. Initialize the module

  renderSkillCards();
  updateProgressInformation();

});
