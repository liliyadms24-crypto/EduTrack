const navIcons = document.querySelectorAll(".nav-icon");
const themeToggle = document.querySelector("#themeToggle");
const searchInput = document.querySelector("#dashboardSearch");
const continueButton = document.querySelector("#continueButton");
const languageButton = document.querySelector("#languageButton");

const translations = {
  uz: {
    searchPlaceholder: "Dars, vazifa yoki imkoniyat qidirish...",
    "nav.home": "Bosh sahifa",
    "nav.analytics": "Tahlillar",
    "nav.lessons": "Darslar",
    "nav.tasks": "Topshiriqlar",
    "nav.calendar": "Jadval",
    dateHome: "Dushanba, 15-dekabr",
    greeting: "Xayrli tong, Aziza!",
    week: "Hafta",
    goalLabel: "Kunlik maqsad",
    goalTitle: "O'rganishda davom eting!",
    goalText: "Bugungi 3 soatlik o'qish maqsadingizni bajarish uchun atigi 45 daqiqa qoldi.",
    continueStudy: "O'qishni davom ettirish",
    progressTitle: "Sizning progressingiz",
    tasksTitle: "Kelayotgan topshiriqlar",
    tasksSubtitle: "Keyingi topshiriqlar",
    viewAll: "Hammasi",
  },
  en: {
    searchPlaceholder: "Search lessons, tasks or opportunities...",
    "nav.home": "Home",
    "nav.analytics": "Analytics",
    "nav.lessons": "Lessons",
    "nav.tasks": "Tasks",
    "nav.calendar": "Schedule",
    dateHome: "Monday, December 15",
    greeting: "Good morning, Aziza!",
    week: "Week",
    goalLabel: "Daily goal",
    goalTitle: "Keep learning!",
    goalText: "Only 45 minutes left to complete today's 3-hour study goal.",
    continueStudy: "Continue learning",
    progressTitle: "Your Progress",
    tasksTitle: "Upcoming Tasks",
    tasksSubtitle: "Your next assignments",
    viewAll: "View all",
  },
};

const textTranslations = {
  uzToEn: {
    "Bosh sahifa": "Home",
    "Tahlillar": "Analytics",
    "Darslar": "Lessons",
    "Topshiriqlar": "Tasks",
    "Jadval": "Schedule",
    "Profil menyusi": "Profile menu",
    "O'quv ma'lumotlari": "Study data",
    "Study Analytics": "Study Analytics",
    "O'quv progressi": "Study progress",
    "O'quv ko'rsatkichlari": "Study indicators",
    "TOPSHIRIQLAR": "TASKS",
    "O'RGANISH SOATI": "STUDY HOURS",
    "BAJARILGAN": "COMPLETED",
    "YANGI FANLAR": "NEW SUBJECTS",
    "Eng ko'p o'rganilgan fanlar": "Most studied subjects",
    "Fan": "Subject",
    "Soat": "Hours",
    "Matematika": "Mathematics",
    "Ingliz tili": "English",
    "Fizika": "Physics",
    "Kimyo": "Chemistry",
    "Jami topshiriqlar": "Total tasks",
    "Bajarilmagan": "Incomplete",
    "Tugatilgan": "Completed",
    "Faol": "Active",
    "Barcha topshiriqlar": "All tasks",
    "Barcha darslar": "All lessons",
    "Davom etmoqda": "In progress",
    "Jami kurslar": "Total courses",
    "Darslar soni": "Number of lessons",
    "Umumiy progress": "Overall progress",
    "Joriy kurslar": "Current courses",
    "Yangi dars": "New lesson",
    "Yangi topshiriq": "New task",
    "Eng so'nggi": "Most recent",
    "Muddati": "Deadline",
    "Holati": "Status",
    "Topshiriq": "Task",
    "Bajarilmoqda": "In progress",
    "Muddati yaqin": "Deadline soon",
    "Hammasi": "All",
    "Bugun": "Today",
    "Oy": "Month",
    "Hafta": "Week",
    "Dars": "Lesson",
    "Imtihon": "Exam",
    "Topshiriqlar statistikasi": "Task statistics",
  },
  enToUz: {
    "Home": "Bosh sahifa",
    "Analytics": "Tahlillar",
    "Lessons": "Darslar",
    "Tasks": "Topshiriqlar",
    "Schedule": "Jadval",
    "Profile menu": "Profil menyusi",
    "Study data": "O'quv ma'lumotlari",
    "Study progress": "O'quv progressi",
    "Study indicators": "O'quv ko'rsatkichlari",
    "TASKS": "TOPSHIRIQLAR",
    "STUDY HOURS": "O'RGANISH SOATI",
    "COMPLETED": "BAJARILGAN",
    "NEW SUBJECTS": "YANGI FANLAR",
    "Most studied subjects": "Eng ko'p o'rganilgan fanlar",
    "Subject": "Fan",
    "Hours": "Soat",
    "Mathematics": "Matematika",
    "English": "Ingliz tili",
    "Physics": "Fizika",
    "Chemistry": "Kimyo",
    "Total tasks": "Jami topshiriqlar",
    "Incomplete": "Bajarilmagan",
    "Completed": "Tugatilgan",
    "Active": "Faol",
    "All tasks": "Barcha topshiriqlar",
    "All lessons": "Barcha darslar",
    "In progress": "Davom etmoqda",
    "Total courses": "Jami kurslar",
    "Number of lessons": "Darslar soni",
    "Overall progress": "Umumiy progress",
    "Current courses": "Joriy kurslar",
    "New lesson": "Yangi dars",
    "New task": "Yangi topshiriq",
    "Most recent": "Eng so'nggi",
    "Deadline": "Muddati",
    "Status": "Holati",
    "Task": "Topshiriq",
    "Deadline soon": "Muddati yaqin",
    "All": "Hammasi",
    "Today": "Bugun",
    "Month": "Oy",
    "Week": "Hafta",
    "Lesson": "Dars",
    "Exam": "Imtihon",
  },
};

function translateVisibleText(language) {
  const dictionary = language === "en" ? textTranslations.uzToEn : textTranslations.enToUz;
  const dashboard = document.querySelector(".dashboard");
  if (!dashboard) return;

  const walker = document.createTreeWalker(dashboard, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const original = node.textContent;
    const value = original.trim();
    if (dictionary[value]) {
      node.textContent = original.replace(value, dictionary[value]);
    }
  }
}

function setLanguage(language) {
  const isUzbek = language === "uz";
  const copy = translations[language];

  document.documentElement.lang = language;
  localStorage.setItem("edutrack-language", language);

  if (languageButton) {
    languageButton.innerHTML = isUzbek ? "🇺🇿 <span>Uz</span>" : "🇬🇧 <span>En</span>";
  }

  if (searchInput) searchInput.placeholder = copy.searchPlaceholder;

  document.querySelector('[data-page="home"]')?.setAttribute("title", copy["nav.home"]);
  document.querySelector('[data-page="analytics"]')?.setAttribute("title", copy["nav.analytics"]);
  document.querySelector('[data-page="lessons"]')?.setAttribute("title", copy["nav.lessons"]);
  document.querySelector('[data-page="tasks"]')?.setAttribute("title", copy["nav.tasks"]);
  document.querySelector('[data-page="calendar"]')?.setAttribute("title", copy["nav.calendar"]);

  const dateLabel = document.querySelector("#homePage .date-label");
  if (dateLabel) dateLabel.textContent = copy.dateHome;

  const greeting = document.querySelector("#homePage .page-heading h1");
  if (greeting) greeting.innerHTML = `${copy.greeting} <span>👋</span>`;

  const weekButton = document.querySelector("#homePage .page-heading .period-button");
  if (weekButton) weekButton.innerHTML = `${copy.week} <span>⌄</span>`;

  const welcomeLabel = document.querySelector(".welcome-label");
  if (welcomeLabel) welcomeLabel.textContent = copy.goalLabel;
  const welcomeTitle = document.querySelector(".welcome-copy h2");
  if (welcomeTitle) welcomeTitle.textContent = copy.goalTitle;
  const welcomeText = document.querySelector(".welcome-copy p");
  if (welcomeText) welcomeText.textContent = copy.goalText;
  if (continueButton) continueButton.innerHTML = `${copy.continueStudy} <span>→</span>`;

  const progressCardHeading = document.querySelector(".progress-card .card-heading h2");
  if (progressCardHeading) progressCardHeading.textContent = copy.progressTitle;
  const upcomingHeading = document.querySelector(".upcoming-card .card-heading h2");
  if (upcomingHeading) upcomingHeading.textContent = copy.tasksTitle;
  const upcomingSubtitle = document.querySelector(".upcoming-card .card-heading p");
  if (upcomingSubtitle) upcomingSubtitle.textContent = copy.tasksSubtitle;

  document.querySelectorAll(".card-heading .text-button").forEach((button) => {
    button.textContent = copy.viewAll;
  });

  translateVisibleText(language);
}

languageButton?.addEventListener("click", () => {
  const currentLanguage = localStorage.getItem("edutrack-language") || "uz";
  setLanguage(currentLanguage === "uz" ? "en" : "uz");
});

setLanguage(localStorage.getItem("edutrack-language") || "uz");

const savedTheme = localStorage.getItem("edutrack-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.setAttribute("aria-label", "Kunduzgi rejim");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("edutrack-theme", isDark ? "dark" : "light");
  themeToggle.setAttribute("aria-label", isDark ? "Kunduzgi rejim" : "Kechki rejim");
});

const pageMap = {
  home: "homePage",
  analytics: "analyticsPage",
  lessons: "lessonsPage",
  tasks: "tasksPage",
  calendar: "calendarPage",
};

function showPage(pageName, updateHash = true) {
  const targetId = pageMap[pageName];
  if (!targetId) return;

  document.querySelectorAll(".page-view").forEach((page) => page.classList.remove("active-view"));
  document.querySelectorAll(".nav-icon").forEach((item) => item.classList.remove("active"));

  const targetPage = document.querySelector(`#${targetId}`);
  const targetIcon = document.querySelector(`[data-page="${pageName}"]`);
  if (!targetPage) return;

  targetPage.classList.add("active-view");
  if (targetIcon) targetIcon.classList.add("active");
  if (updateHash) history.replaceState(null, "", `#${pageName}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navIcons.forEach((icon) => {
  icon.addEventListener("click", () => {
    showPage(icon.dataset.page);
  });
});

const initialPage = window.location.hash.slice(1);
if (pageMap[initialPage]) {
  showPage(initialPage, false);
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  document.querySelectorAll(".home-grid .card").forEach((card) => {
    card.hidden = Boolean(query) && !card.textContent.toLowerCase().includes(query);
  });
});

continueButton.addEventListener("click", () => {
  document.querySelector(".progress-card").scrollIntoView({ behavior: "smooth", block: "center" });
});

const profileButton = document.querySelector("#profileButton");
const profileMenu = document.querySelector("#profileMenu");

function closeProfileMenu() {
  if (!profileMenu || !profileButton) return;
  profileMenu.hidden = true;
  profileButton.setAttribute("aria-expanded", "false");
}

profileButton?.addEventListener("click", (event) => {
  event.stopPropagation();
  if (!profileMenu) return;
  const willOpen = profileMenu.hidden;
  profileMenu.hidden = !willOpen;
  profileButton.setAttribute("aria-expanded", willOpen ? "true" : "false");
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".profile-menu-wrapper")) closeProfileMenu();
});

document.querySelectorAll("[data-profile-action]").forEach((action) => {
  action.addEventListener("click", () => {
    const actionName = action.dataset.profileAction;
    closeProfileMenu();

    if (actionName === "logout") {
      const confirmed = window.confirm("Profildan chiqishni xohlaysizmi?");
      if (confirmed) showPage("home");
    }
  });
});

const weekGrid = document.querySelector("#weekGrid");
const monthGrid = document.querySelector("#monthGrid");

document.querySelectorAll(".schedule-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".schedule-tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const showMonth = tab.textContent.trim() === "Oy";
    if (weekGrid) {
      weekGrid.hidden = showMonth;
      weekGrid.style.display = showMonth ? "none" : "grid";
    }
    if (monthGrid) {
      monthGrid.hidden = !showMonth;
      monthGrid.style.display = showMonth ? "grid" : "none";
    }

    const dateLabel = document.querySelector("#calendarPage .date-label");
    if (dateLabel) {
      dateLabel.textContent = showMonth ? "Dekabr, 2026" : "15-21 dekabr, 2026";
    }
  });
});

const previousWeekButton = document.querySelector("#previousWeek");
const nextWeekButton = document.querySelector("#nextWeek");
const todayButton = document.querySelector("#todayButton");

previousWeekButton?.addEventListener("click", () => {
  weekGridNotice("Oldingi hafta tanlandi");
});

nextWeekButton?.addEventListener("click", () => {
  weekGridNotice("Keyingi hafta tanlandi");
});

todayButton?.addEventListener("click", () => {
  weekGridNotice("Joriy hafta ko'rsatilmoqda");
});

function filterTasks(filter) {
  document.querySelectorAll(".task-tab").forEach((item) => {
    const isActive = item.dataset.taskFilter === filter;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  document.querySelectorAll(".task-row").forEach((row) => {
    row.hidden = filter !== "all" && row.dataset.status !== filter;
  });
}

const taskTabsContainer = document.querySelector(".task-tabs");
taskTabsContainer?.addEventListener("click", (event) => {
  const tab = event.target.closest(".task-tab");
  if (!tab) return;
  filterTasks(tab.dataset.taskFilter);
});

filterTasks("active");

function filterLessons(filter) {
  document.querySelectorAll(".lesson-tab").forEach((item) => {
    const isActive = item.dataset.lessonFilter === filter;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  document.querySelectorAll(".lesson-card").forEach((card) => {
    card.hidden = filter !== "all" && card.dataset.lessonStatus !== filter;
  });
}

document.querySelector(".lesson-tabs")?.addEventListener("click", (event) => {
  const tab = event.target.closest(".lesson-tab");
  if (!tab) return;
  filterLessons(tab.dataset.lessonFilter);
});

document.querySelectorAll(".task-check:not(.checked)").forEach((check) => {
  check.addEventListener("click", () => {
    const row = check.closest(".task-row");
    if (!row) return;

    row.dataset.status = "completed";
    row.classList.add("completed-row");
    check.classList.add("checked");
    check.textContent = "✓";
    check.setAttribute("aria-pressed", "true");
    check.setAttribute("aria-label", "Topshiriq bajarilgan");

    const status = row.querySelector(".status-badge");
    if (status) {
      status.className = "status-badge completed-status";
      status.textContent = "Tugatilgan";
    }
  });
});

function weekGridNotice(message) {
  const dateLabel = document.querySelector("#calendarPage .date-label");
  if (!dateLabel) return;

  dateLabel.dataset.original ||= dateLabel.textContent;
  dateLabel.textContent = message;
  window.clearTimeout(weekGridNotice.timer);
  weekGridNotice.timer = window.setTimeout(() => {
    dateLabel.textContent = dateLabel.dataset.original;
  }, 1200);
}
