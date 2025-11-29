const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

const currentTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcon(newTheme);

  themeToggle.style.transform = "scale(1.2) rotate(180deg)";
  setTimeout(() => {
    themeToggle.style.transform = "scale(1) rotate(0deg)";
  }, 300);
});

function updateThemeIcon(theme) {
  if (theme === "dark") {
    themeIcon.className = "fas fa-moon";
  } else {
    themeIcon.className = "fas fa-sun";
  }
}

const output = document.getElementById("output");

function animateOutput() {
  output.classList.add("animating");
  setTimeout(() => {
    output.classList.remove("animating");
  }, 1500);
}

function runForLoop() {
  animateOutput();
  output.innerHTML =
    "<div style='color: var(--accent); margin-bottom: 10px;'><i class='fas fa-code'></i> <b>For Loop Code:</b></div>" +
    "<div class='code-block' style='margin-bottom: 15px;'>" +
    "for (let i = 1; i <= 5; i++) {<br>" +
    "&nbsp;&nbsp;console.log('Iteration: ' + i);<br>" +
    "}" +
    "</div>" +
    "<div style='color: var(--success); margin-bottom: 10px;'><i class='fas fa-terminal'></i> <b>Output:</b></div>";

  setTimeout(() => {
    for (let i = 1; i <= 5; i++) {
      setTimeout(() => {
        output.innerHTML += `<div style="margin: 5px 0; padding: 8px; background: var(--code-bg); border-radius: 5px;">Iteration ${i}: ${"⭐".repeat(
          i
        )}</div>`;
        output.scrollTop = output.scrollHeight;
      }, i * 500);
    }

    setTimeout(() => {
      output.innerHTML +=
        "<div style='margin-top: 15px; color: var(--success);'><i class='fas fa-check-circle'></i> For Loop Complete!</div>";
    }, 3000);
  }, 100);
}

function runForOfLoop() {
  animateOutput();
  const fruits = [
    "🍎 Apple",
    "🍌 Banana",
    "🍒 Cherry",
    "🍇 Grape",
    "🍊 Orange",
  ];
  output.innerHTML =
    "<div style='color: var(--accent); margin-bottom: 10px;'><i class='fas fa-code'></i> <b>For...Of Loop Code:</b></div>" +
    "<div class='code-block' style='margin-bottom: 15px;'>" +
    "let fruits = ['🍎', '🍌', '🍒', '🍇', '🍊'];<br>" +
    "for (let fruit of fruits) {<br>" +
    "&nbsp;&nbsp;console.log(fruit);<br>" +
    "}" +
    "</div>" +
    "<div style='color: var(--success); margin-bottom: 10px;'><i class='fas fa-terminal'></i> <b>Output:</b></div>";

  setTimeout(() => {
    fruits.forEach((fruit, index) => {
      setTimeout(() => {
        output.innerHTML += `<div style="margin: 5px 0; padding: 8px; background: var(--code-bg); border-radius: 5px; font-size: 1.2rem;">Fruit: ${fruit}</div>`;
        output.scrollTop = output.scrollHeight;
      }, index * 600);
    });

    setTimeout(() => {
      output.innerHTML +=
        "<div style='margin-top: 15px; color: var(--success);'><i class='fas fa-check-circle'></i> For...Of Loop Complete!</div>";
    }, 3500);
  }, 100);
}

function runForInLoop() {
  animateOutput();
  const person = {
    name: "Alice",
    age: 25,
    city: "Wonderland",
    job: "Developer",
    hobby: "Coding",
  };

  output.innerHTML =
    "<div style='color: var(--accent); margin-bottom: 10px;'><i class='fas fa-code'></i> <b>For...In Loop Code:</b></div>" +
    "<div class='code-block' style='margin-bottom: 15px;'>" +
    "let person = {name: 'Alice', age: 25, city: 'Wonderland', job: 'Developer'};<br>" +
    "for (let key in person) {<br>" +
    "&nbsp;&nbsp;console.log(key + ': ' + person[key]);<br>" +
    "}" +
    "</div>" +
    "<div style='color: var(--success); margin-bottom: 10px;'><i class='fas fa-terminal'></i> <b>Output:</b></div>";

  setTimeout(() => {
    let index = 0;
    for (let key in person) {
      setTimeout(() => {
        output.innerHTML += `<div style="margin: 5px 0; padding: 8px; background: var(--code-bg); border-radius: 5px;">${key}: <b>${person[key]}</b></div>`;
        output.scrollTop = output.scrollHeight;
      }, index * 600);
      index++;
    }

    setTimeout(() => {
      output.innerHTML +=
        "<div style='margin-top: 15px; color: var(--success);'><i class='fas fa-check-circle'></i> For...In Loop Complete!</div>";
    }, 3500);
  }, 100);
}

function runBreakContinue() {
  animateOutput();
  output.innerHTML =
    "<div style='color: var(--accent); margin-bottom: 10px;'><i class='fas fa-code'></i> <b>Break/Continue Code:</b></div>" +
    "<div class='code-block' style='margin-bottom: 15px;'>" +
    "for (let i = 1; i <= 10; i++) {<br>" +
    "&nbsp;&nbsp;if (i === 3) continue;<br>" +
    "&nbsp;&nbsp;if (i === 8) break;<br>" +
    "&nbsp;&nbsp;console.log('Counting: ' + i);<br>" +
    "}" +
    "</div>" +
    "<div style='color: var(--success); margin-bottom: 10px;'><i class='fas fa-terminal'></i> <b>Output:</b></div>";

  setTimeout(() => {
    let delay = 0;
    for (let i = 1; i <= 10; i++) {
      if (i === 3) {
        setTimeout(() => {
          output.innerHTML += `<div style="margin: 5px 0; padding: 8px; background: rgba(255,0,0,0.2); border-radius: 5px; color: var(--accent);"><i class='fas fa-forward'></i> Skipping ${i} with continue</div>`;
          output.scrollTop = output.scrollHeight;
        }, delay * 600);
        delay++;
        continue;
      }

      if (i === 8) {
        setTimeout(() => {
          output.innerHTML += `<div style="margin: 5px 0; padding: 8px; background: rgba(255,0,0,0.3); border-radius: 5px; color: var(--accent);"><i class='fas fa-stop'></i> Stopping at ${i} with break</div>`;
          output.scrollTop = output.scrollHeight;
        }, delay * 600);
        break;
      }

      setTimeout(() => {
        output.innerHTML += `<div style="margin: 5px 0; padding: 8px; background: var(--code-bg); border-radius: 5px;">Counting: ${i} ${"🔵".repeat(
          i
        )}</div>`;
        output.scrollTop = output.scrollHeight;
      }, delay * 600);
      delay++;
    }

    setTimeout(() => {
      output.innerHTML +=
        "<div style='margin-top: 15px; color: var(--success);'><i class='fas fa-check-circle'></i> Break/Continue Demo Complete!</div>";
    }, delay * 600 + 500);
  }, 100);
}

function clearOutput() {
  animateOutput();
  setTimeout(() => {
    output.innerHTML =
      "<div style='text-align: center; padding: 20px;'><i class='fas fa-broom' style='font-size: 2rem; margin-bottom: 10px;'></i><p>Output cleared! Try running another loop!</p></div>";
  }, 500);
}

document.querySelectorAll(".demo-box").forEach((box) => {
  box.addEventListener("click", function () {
    document
      .querySelectorAll(".demo-box")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
  });
});
