/* ================= DARK MODE ================= */

function toggleTheme() {

    document.body.classList.toggle("dark");

    const isDark =
        document.body.classList.contains(
            "dark"
        );

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();

}


/* ================= THEME ICON ================= */

function updateThemeIcon() {

    const button =
        document.getElementById(
            "themeBtn"
        );

    if (!button) return;

    if (
        document.body.classList.contains(
            "dark"
        )
    ) {

        button.textContent = "☀️";

    } else {

        button.textContent = "🌙";

    }

}


/* ================= RTL ================= */

function toggleDirection() {

    document.body.classList.toggle(
        "rtl"
    );


    const isRTL =
        document.body.classList.contains(
            "rtl"
        );


    localStorage.setItem(
        "direction",
        isRTL ? "rtl" : "ltr"
    );


    const button =
        document.getElementById(
            "directionBtn"
        );


    if (button) {

        button.textContent =
            isRTL ? "LTR" : "RTL";

    }

}


/* ================= LOAD SETTINGS ================= */

function loadSettings() {

    const theme =
        localStorage.getItem(
            "theme"
        );


    const direction =
        localStorage.getItem(
            "direction"
        );


    if (theme === "dark") {

        document.body.classList.add(
            "dark"
        );

    }


    if (direction === "rtl") {

        document.body.classList.add(
            "rtl"
        );

    }


    updateThemeIcon();

}


loadSettings();