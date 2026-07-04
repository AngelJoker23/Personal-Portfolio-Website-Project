// --- Theme Toggle Logic ---
const themeToggle = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme");

//Check for saved theme preference
if (currentTheme) {
  document.documentElement.setAttribute("data-theme", currentTheme);
}

//Toggle theme functionality
themeToggle.addEventListener("click", () => {
  let theme = document.documentElement.getAttribute("data-theme");

  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
});

// --- Typewriter Effect Logic --
const words = [
  "Developer.",
  "Problem Solver.",
  "Designer.",
  "Creator.",
  "Innovator.",
];
let i = 0;
let timer;

function typingEffect() {
  let word = words[i].split("");
  var loopTyping = function() {
    if (word.length > 0) {
      document.getElementById("typewriter").innerHTML += word.shift();
    } else {
      setTimeout(deletingEffect, 2000); //Wait before deleting
      return false;
    }
    timer = setTimeout(loopTyping, 100); //Typing speed
  };
  loopTyping();
}

function deletingEffect() {
  let word = words[i].split("");
  var loopDeleting = function() {
    if (word.length > 0) {
      word.pop(); //Remove the last letter
      document.getElementById("typewriter").innerHTML = word.join("");
    } else {
      // Move to the next word in the array (and loop backk to 0 at the end)
      i = (i + 1) % words.length;
      setTimeout(typingEffect, 500); //Wait 0.5 seconds before typing next word
      return false;
    }
    timer = setTimeout(loopDeleting, 50); //Speed of deleting (faster than typing)
  };
  loopDeleting();
}

//Start the animation when the page loads
document.addEventListener("DOMContentLoaded", typingEffect);
