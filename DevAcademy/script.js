document.addEventListener("DOMContentLoaded", function () {

    const themeBtn = document.getElementById("themeBtn");
    if (localStorage.getItem("devAcademyTheme") === "dark") {
        document.body.classList.add("dark-mode");
        if (themeBtn) themeBtn.textContent = "Light Mode";
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
            localStorage.setItem("devAcademyTheme", isDark ? "dark" : "light");
        });
    }

    const courseSearch = document.getElementById("courseSearch");
    const trackFilter = document.getElementById("trackFilter");
    const courseCards = document.querySelectorAll(".course-card");

    function filterCourses() {
        const keyword = courseSearch.value.toLowerCase();
        const track = trackFilter.value;

        courseCards.forEach(function (card) {
            const title = card.getAttribute("data-title").toLowerCase();
            const cardTrack = card.getAttribute("data-track");

            const matchTitle = title.includes(keyword);
            const matchTrack = (track === "all" || cardTrack === track);

            card.style.display = (matchTitle && matchTrack) ? "flex" : "none";
        });
    }

    if (courseSearch && trackFilter) {
        courseSearch.addEventListener("input", filterCourses);
        trackFilter.addEventListener("change", filterCourses);
    }

    const addPlanButtons = document.querySelectorAll(".add-plan-btn");
    const planList = document.getElementById("planList");
    const planCount = document.getElementById("planCount");
    const totalHoursSpan = document.getElementById("totalHours");
    const totalCostSpan = document.getElementById("totalCost");
    const resetPlanBtn = document.getElementById("resetPlanBtn");

    let studyPlan = [];

    function updateStudyPlanUI() {
        if (!planList) return;
        planList.innerHTML = "";

        if (studyPlan.length === 0) {
            planList.innerHTML = '<p style="color: var(--text-light);">No courses added to your study plan yet.</p>';
            planCount.textContent = "0";
            totalHoursSpan.textContent = "0";
            totalCostSpan.textContent = "0";
            return;
        }

        let hoursSum = 0;
        let costSum = 0;

        studyPlan.forEach(function (course, index) {
            hoursSum += course.hours;
            costSum += course.price;

            const row = document.createElement("div");
            row.className = "plan-item";

            const text = document.createElement("span");
            text.textContent = course.name + " (" + course.hours + " hrs - $" + course.price + ")";

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.className = "btn btn-outline";
            removeBtn.style.padding = "0.25rem 0.7rem";
            removeBtn.addEventListener("click", function () {
                studyPlan.splice(index, 1);
                updateStudyPlanUI();
            });

            row.appendChild(text);
            row.appendChild(removeBtn);
            planList.appendChild(row);
        });

        planCount.textContent = studyPlan.length;
        totalHoursSpan.textContent = hoursSum;
        totalCostSpan.textContent = costSum;
    }

    addPlanButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const name = btn.getAttribute("data-name");
            const hours = parseInt(btn.getAttribute("data-hours"));
            const price = parseFloat(btn.getAttribute("data-price"));

            // منع تكرار نفس الدورة في الخطة
            const exists = studyPlan.some(item => item.name === name);
            if (exists) {
                alert("This course is already in your study plan!");
                return;
            }

            studyPlan.push({ name: name, hours: hours, price: price });
            updateStudyPlanUI();
        });
    });

    if (resetPlanBtn) {
        resetPlanBtn.addEventListener("click", function () {
            studyPlan = [];
            updateStudyPlanUI();
        });
    }

    const enrollForm = document.getElementById("enrollForm");
    if (enrollForm) {
        enrollForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let valid = true;

            document.querySelectorAll(".error-text").forEach(el => el.textContent = "");
            document.getElementById("successBanner").textContent = "";

            const name = document.getElementById("studentName").value.trim();
            const email = document.getElementById("studentEmail").value.trim();
            const course = document.getElementById("selectedCourse").value;
            const level = document.querySelector('input[name="level"]:checked');
            const goals = document.getElementById("goals").value.trim();
            const agreed = document.getElementById("agreeCheck").checked;

            if (name.length < 3) {
                document.getElementById("errName").textContent = "Please enter your full name (at least 3 characters).";
                valid = false;
            }

            if (!email.includes("@") || !email.includes(".")) {
                document.getElementById("errEmail").textContent = "Please enter a valid email address.";
                valid = false;
            }

            if (course === "") {
                document.getElementById("errCourse").textContent = "Please select a course from the list.";
                valid = false;
            }

            if (!level) {
                document.getElementById("errLevel").textContent = "Please select your experience level.";
                valid = false;
            }

            if (goals.length < 10) {
                document.getElementById("errGoals").textContent = "Please write at least 10 characters about your goals.";
                valid = false;
            }

            if (!agreed) {
                document.getElementById("errCheck").textContent = "Please check the confirmation box.";
                valid = false;
            }

            if (valid) {
                document.getElementById("successBanner").textContent = "Registration successful! Welcome to DevAcademy, " + name + ".";
                enrollForm.reset();
            }
        });
    }
});
