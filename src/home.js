// https://www.freecodecamp.org/news/how-to-build-a-dark-mode-switcher-with-tailwind-css-and-flowbite

const themeButton = document.getElementById("theme-toggle");
const themeButtonDark = document.getElementById("theme-toggle-dark-icon");
const themeButtonLight = document.getElementById("theme-toggle-light-icon");

if (
  localStorage.getItem("color-theme") === "dark" ||
  (!("color-theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  themeButtonLight.classList.remove("hidden");
} else {
  themeButtonDark.classList.remove("hidden");
}

//Toggle behaviour

themeButton.addEventListener("click", toggleMode);

function toggleMode() {
  //Toggle icon
  themeButtonDark.classList.toggle("hidden");
  themeButtonLight.classList.toggle("hidden");

  // if it set  in the local storage

  if (localStorage.getItem("color-theme")) {
    //if light, make it dark and save in local storage

    if (localStorage.getItem("color-theme") === "light") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("color-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("color-theme", "light");
    }
  } else {
    //if not in local storage
    if (document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("color-theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("color-theme", "dark");
    }
  }
}
