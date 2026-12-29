// HTML links and the full catalogue still work without scripts.
const showcase = document.querySelector(".showcase");
if (showcase) {
  const slides = [...showcase.querySelectorAll(".slide")];
  const controls = showcase.querySelector(".controls");
  let index = 0;
  function move(direction) {
    slides[index].hidden = true;
    index = (index + direction + slides.length) % slides.length;
    slides[index].hidden = false;
  }
  controls.hidden = false;
  controls.firstElementChild.addEventListener("click", () => move(-1));
  controls.lastElementChild.addEventListener("click", () => move(1));
}

const filters = document.querySelector(".filters");
if (filters) {
  const buttons = [...filters.querySelectorAll("button")];
  const projects = [...document.querySelectorAll("[data-group]")];
  const results = document.getElementById("results");
  function show(button) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(button === b)));
    projects.forEach((p) => {
      p.hidden = button !== buttons[0] && p.dataset.group !== button.textContent;
    });
    results.textContent = projects.filter((p) => !p.hidden).length + " projects shown";
  }
  filters.hidden = false;
  buttons.forEach((b) => b.addEventListener("click", () => show(b)));
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.hidden && projects.includes(target)) {
      show(buttons[0]);
      target.scrollIntoView();
    }
  });
}

document.querySelectorAll(".photos input").forEach((input) => {
  const setPosition = () => {
    input.parentNode.style.setProperty("--split", input.value + "%");
    input.setAttribute("aria-valuetext", input.value + "% before, " + (100 - input.value) + "% after");
  };
  input.addEventListener("input", setPosition);
  setPosition();
});
