document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    if (!form) return;

    const decimalFieldIds = [
        "cent",
        "ccent",
        "gpa",
        "numberofinternships",
        "numberofyears",
        "yearsofexperience"
    ];
    decimalFieldIds.forEach((id) => {
        const input = document.getElementById(id);
        if (input && input.type === "number") {
            input.setAttribute("step", "any");
        }
    });

    const yearFieldIds = ["firstyear", "lastyear", "ufirstyear", "ulastyear"];
    yearFieldIds.forEach((id) => {
        const input = document.getElementById(id);
        if (input && input.type === "number") {
            input.setAttribute("step", "1");
        }
    });

    const feedbackBox = document.createElement("div");
    feedbackBox.id = "form-feedback";
    feedbackBox.style.margin = "16px auto";
    feedbackBox.style.padding = "12px 16px";
    feedbackBox.style.borderRadius = "10px";
    feedbackBox.style.maxWidth = "540px";
    feedbackBox.style.fontFamily = "sans-serif";
    feedbackBox.style.fontSize = "15px";
    feedbackBox.style.display = "none";

    const submitBtn = document.getElementById("submit");
    if (submitBtn && submitBtn.parentElement) {
        submitBtn.closest("div").insertAdjacentElement("beforebegin", feedbackBox);
    } else {
        form.appendChild(feedbackBox);
    }

    function showMessage(messages, isSuccess = false) {
        feedbackBox.style.display = "block";
        if (isSuccess) {
            feedbackBox.style.backgroundColor = "#e6f4ea";
            feedbackBox.style.color = "#137333";
            feedbackBox.style.border = "1px solid #34a853";
            feedbackBox.innerHTML = `<strong>${messages[0]}</strong>`;
        } else {
            feedbackBox.style.backgroundColor = "#fce8e6";
            feedbackBox.style.color = "#c5221f";
            feedbackBox.style.border = "1px solid #ea4335";
            const items = messages.map((msg) => `<li>${msg}</li>`).join("");
            feedbackBox.innerHTML = `<strong>Please fix the following issues:</strong><ul style="margin: 8px 0 0 20px;">${items}</ul>`;
        }
    }

    function clearMessage() {
        feedbackBox.style.display = "none";
        feedbackBox.innerHTML = "";
    }

    function isValidNumber(val) {
        if (val === "") return false;
        return !Number.isNaN(Number(val)) && Number.isFinite(Number(val));
    }

    function isValidPercentage(val) {
        if (!isValidNumber(val)) return false;
        const num = Number(val);
        return num >= 0 && num <= 100;
    }

    function isValidYear(val) {
        if (val === "") return false;
        const num = Number(val);
        return Number.isInteger(num) && num >= 1950 && num <= 2035;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearMessage();

        const errors = [];

        const getVal = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : "";
        };

        const name = getVal("name");
        const ambitions = getVal("ambitions");
        if (!name) errors.push("Full Name is missing.");
        else if (/\d/.test(name)) errors.push("Full Name looks wrong (should not contain numbers).");

        if (!ambitions) errors.push("Future ambitions are missing.");

        const sname = getVal("sname");
        const cent = getVal("cent");
        if (!sname) errors.push("School name is missing.");
        if (!isValidPercentage(cent)) {
            errors.push("School Percentage is missing or invalid (enter a number or decimal from 0 to 100).");
        }

        const cname = getVal("cname");
        const firstyear = getVal("firstyear");
        const lastyear = getVal("lastyear");
        const ccent = getVal("ccent");

        if (!cname) errors.push("Class 12 College/School name is missing.");
        if (!isValidYear(firstyear)) errors.push("Class 12 freshman year is missing or invalid (e.g., 2020).");
        if (!isValidYear(lastyear)) errors.push("Class 12 passed out year is missing or invalid (e.g., 2022).");
        if (isValidYear(firstyear) && isValidYear(lastyear) && Number(lastyear) < Number(firstyear)) {
            errors.push("Class 12 passed out year cannot be earlier than freshman year.");
        }
        if (!isValidPercentage(ccent)) {
            errors.push("Class 12 Percentage is missing or invalid (enter a number or decimal from 0 to 100).");
        }

        const uname = getVal("uname");
        const ufirstyear = getVal("ufirstyear");
        const ulastyear = getVal("ulastyear");
        const gpa = getVal("gpa");

        if (!uname) errors.push("College/University name is missing.");
        if (!isValidYear(ufirstyear)) errors.push("University freshman year is missing or invalid.");
        if (!isValidYear(ulastyear)) errors.push("University passed out year is missing or invalid.");
        if (isValidYear(ufirstyear) && isValidYear(ulastyear) && Number(ulastyear) < Number(ufirstyear)) {
            errors.push("University passed out year cannot be earlier than freshman year.");
        }
        if (!isValidNumber(gpa) || Number(gpa) < 0 || Number(gpa) > 10) {
            errors.push("GPA is missing or invalid (enter a number or decimal between 0 and 10).");
        }

        const skills = getVal("skills");
        const numInternships = getVal("numberofinternships");
        const internship = getVal("internship");
        const course = getVal("course");

        if (!skills) errors.push("Technical skills are missing.");
        if (!isValidNumber(numInternships) || Number(numInternships) < 0) {
            errors.push("Number of internships is missing or invalid (enter 0 or a positive number/decimal, such as 1.5).");
        } else if (Number(numInternships) > 0) {
            if (!internship) errors.push("Internship name is missing because you entered internships done greater than 0.");
            if (!course) errors.push("Internship course is missing because you entered internships done greater than 0.");
        }

        const totalExp = getVal("numberofyears");
        const company = getVal("nameofcompany");
        const expYears = getVal("yearsofexperience");

        if (!isValidNumber(totalExp) || Number(totalExp) < 0) {
            errors.push("Total working experience is missing or invalid (enter 0 or a positive number/decimal, such as 2.5).");
        }
        if (isValidNumber(totalExp) && Number(totalExp) > 0) {
            if (!company) errors.push("Name of working company is missing.");
            if (!isValidNumber(expYears) || Number(expYears) < 0) {
                errors.push("Years of experience for the company is missing or invalid (enter 0 or a positive number/decimal).");
            }
        }

        const lang = getVal("lang");
        if (!lang) errors.push("Speaking languages are missing.");

        if (errors.length > 0) {
            showMessage(errors, false);
        } else {
            showMessage(["All details look valid! Redirecting to Types of resumes ..."], true);
            setTimeout(() => {
                window.location.href = "resume2.html";
            }, 600);
        }
    });

    form.addEventListener("reset", () => {
        clearMessage();
    });
});