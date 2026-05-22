const scenes = {
  intro: {
    issue: "Issue 01",
    path: "Origin",
    title: "The Day the Clock Stopped",
    visual: "scene-intro scene-storage-room",
    text: [
      "You stay late after school helping clean the old theater storage room while rain pounds against the windows outside. As you move broken props and dusty boxes, you notice a silver stopwatch hidden beneath a collapsed shelf.",
      "The second you pick it up, everything freezes. The rain outside hangs motionless in the air, the lights stop flickering, and even the dust around you stops moving.",
      "Glowing words appear across the face of the stopwatch: TIME AWAITS YOUR CHOICE. Two buttons appear, one spinning backward and the other forward."
    ],
    choices: [
      {
        label: "Journey backward in time",
        helper: "Leap toward a disaster history remembers forever.",
        target: "past"
      },
      {
        label: "Propel yourself into the future",
        helper: "Race ahead to discover what humanity becomes.",
        target: "future"
      }
    ]
  },
  past: {
    issue: "Issue 02",
    path: "Past Timeline",
    title: "Back in Time",
    visual: "scene-past scene-chernobyl-road",
    text: [
      "The world tears apart into blinding light. Buildings shift, cars change, and years peel away until you stumble onto a dusty road beneath a gray sky.",
      "Old Soviet vehicles roll past. In the distance, smokestacks rise above the Chernobyl Nuclear Power Plant. The stopwatch confirms the date: one week before the 1986 disaster.",
      "You know exactly what will happen and exactly how to stop it. A cold wind crosses the road while you decide whether to interfere with history."
    ],
    choices: [
      {
        label: "Tell the authorities",
        helper: "Risk your future to stop the reactor test.",
        target: "tell"
      },
      {
        label: "Keep quiet",
        helper: "Protect the timeline, no matter the cost.",
        target: "quiet"
      }
    ]
  },
  tell: {
    issue: "Finale 1A",
    path: "History Rewritten",
    title: "Tell the Authorities",
    visual: "scene-past scene-warn-authorities scene-ending-good",
    text: [
      "You force yourself into the power plant administration building. The officials laugh at first, but their expressions change as you reveal details nobody outside the plant should know.",
      "Engineers rush to inspect the systems you describe. Hours later, the dangerous test is canceled and emergency repairs begin. The disaster never happens.",
      "Relief floods through you until your hands turn transparent. By changing history, you erased the future that created you. As the sun rises over the silent reactor, you disappear knowing millions will live."
    ],
    ending: "The End: Path 1A"
  },
  quiet: {
    issue: "Finale 1B",
    path: "The Timeline Holds",
    title: "Keep Quiet",
    visual: "scene-past scene-reactor-night scene-ending-dark",
    text: [
      "Fear overwhelms you, so you stay silent. For an entire week, every worker you pass becomes another person you know is doomed.",
      "When the night of the disaster arrives, the explosion shakes the ground while a pillar of fire erupts into the sky. Sirens scream as radioactive smoke rises above the reactor.",
      "The stopwatch drags you back to your own time, but normal life no longer feels normal. Every mention of nuclear disasters reminds you that millions suffered because you chose to say nothing."
    ],
    ending: "The End: Path 1B"
  },
  future: {
    issue: "Issue 02",
    path: "Future Timeline",
    title: "To the Future",
    visual: "scene-future scene-savior-city",
    text: [
      "You press the forward button and the world explodes into motion. Buildings rise and collapse, oceans shift, and impossible cities flash beneath you.",
      "You land in an enormous city filled with glowing skyscrapers and silent drones. A crowd stares in shock. Then you see it: a giant statue of yourself labeled THE SAVIOR OF HUMANITY.",
      "An older man explains that a deadly global disease nearly wiped out civilization, but you discovered the cure and died shortly after saving the world."
    ],
    choices: [
      {
        label: "Stay in the future",
        helper: "Hide from the sacrifice history expects.",
        target: "stay"
      },
      {
        label: "Return to fulfill your destiny",
        helper: "Go home and become the cure.",
        target: "destiny"
      }
    ]
  },
  stay: {
    issue: "Finale 2A",
    path: "A Hero Runs",
    title: "Stay in the Future",
    visual: "scene-future scene-outbreak-city scene-ending-dark",
    text: [
      "Terror takes control, so you stay. At first, the advanced world feels incredible. Peaceful cities, impossible technology, and people who view you as a legend surround you.",
      "Then new outbreaks appear across the city feeds. Scientists struggle to contain them while governments collapse under panic. Without your sacrifice, the cure is never discovered.",
      "One night, you stand beneath flickering city lights staring up at your crumbling statue. The words beneath it no longer call you humanity's savior. They read: THE MAN WHO RAN."
    ],
    ending: "The End: Path 2A"
  },
  destiny: {
    issue: "Finale 2B",
    path: "The Cure",
    title: "Return to Fulfill Your Destiny",
    visual: "scene-future scene-hospital-cure scene-ending-good",
    text: [
      "You stare at your statue, accept the future waiting for you, and press the stopwatch. Instantly, you return to the theater storage room as rain continues outside.",
      "Years pass. You study medicine and disease research with relentless focus. When the outbreak begins, hospitals overflow and cities panic, but this time you are prepared.",
      "After years of struggle, you discover the treatment that saves humanity. Delivering it requires direct exposure to the disease, and you move forward anyway. In a quiet hospital room, the stopwatch beside you, you understand that even a short life can change history forever."
    ],
    ending: "The End: Path 2B"
  }
};

const panel = document.querySelector("#storyPanel");
const art = document.querySelector("#panelArt");
const title = document.querySelector("#sceneTitle");
const copy = document.querySelector("#storyCopy");
const kicker = document.querySelector("#sceneKicker");
const pathLabel = document.querySelector("#pathLabel");
const choices = document.querySelector("#choices");
const dots = document.querySelector("#progressDots");
const backButton = document.querySelector("#backButton");
const beginButton = document.querySelector("#beginButton");
const comicBook = document.querySelector("#comicBook");
const restartButton = document.querySelector("#restartButton");
const flash = document.querySelector(".screen-flash");
const startScreen = document.querySelector("#startScreen");

let currentScene = "start";
let historyStack = [];

function showStart(direction = "back") {
  currentScene = "start";
  historyStack = [];
  startScreen.hidden = false;
  comicBook.hidden = true;
  backButton.disabled = true;

  flash.classList.remove("is-active");
  if (direction === "forward") {
    window.requestAnimationFrame(() => flash.classList.add("is-active"));
  }

  if (window.location.hash !== "#start") {
    window.history.pushState(null, "", "#start");
  }
}

function renderScene(sceneId, direction = "forward") {
  const scene = scenes[sceneId];
  currentScene = sceneId;
  startScreen.hidden = true;
  comicBook.hidden = false;

  panel.classList.remove("is-turning");
  flash.classList.remove("is-active");
  window.requestAnimationFrame(() => {
    panel.classList.add("is-turning");
    if (direction === "forward") {
      flash.classList.add("is-active");
    }
  });

  art.className = `panel-art ${scene.visual}`;
  kicker.textContent = scene.issue;
  pathLabel.textContent = scene.path;
  title.textContent = scene.title;
  copy.replaceChildren(...scene.text.map(makeParagraph));

  choices.replaceChildren();
  if (scene.ending) {
    choices.classList.add("ending-actions");
    choices.append(
      makeEndingButton(scene.ending, "Restart", () => {
        showStart();
      }),
      makeEndingButton("Try another path", "Go Back", goBack)
    );
  } else {
    choices.classList.remove("ending-actions");
    scene.choices.forEach((choice) => {
      choices.append(makeChoiceButton(choice));
    });
  }

  renderProgress();
  backButton.disabled = historyStack.length === 0 && sceneId !== "intro";
  if (window.location.hash !== `#${sceneId}`) {
    window.history.pushState(null, "", `#${sceneId}`);
  }
}

function makeParagraph(text) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  return paragraph;
}

function makeChoiceButton(choice) {
  const button = document.createElement("button");
  button.className = "choice-card";
  button.type = "button";
  button.innerHTML = `<strong>${choice.label}</strong><span>${choice.helper}</span>`;
  button.addEventListener("click", () => {
    historyStack.push(currentScene);
    renderScene(choice.target);
  });
  return button;
}

function makeEndingButton(detail, label, action) {
  const button = document.createElement("button");
  button.className = "choice-card";
  button.type = "button";
  button.innerHTML = `<strong>${label}</strong><span>${detail}</span>`;
  button.addEventListener("click", action);
  return button;
}

function renderProgress() {
  const totalDots = 3;
  const filled = Math.min(totalDots, historyStack.length + 1);
  dots.replaceChildren();

  for (let index = 0; index < totalDots; index += 1) {
    const dot = document.createElement("span");
    dot.className = `progress-dot${index < filled ? " is-filled" : ""}`;
    dots.append(dot);
  }
}

function goBack() {
  const previous = historyStack.pop();
  if (previous) {
    renderScene(previous, "back");
  } else if (currentScene !== "start") {
    showStart();
  }
}

backButton.addEventListener("click", goBack);

beginButton.addEventListener("click", () => {
  historyStack = [];
  renderScene("intro");
});

restartButton.addEventListener("click", () => {
  showStart();
});

window.addEventListener("keydown", (event) => {
  const scene = scenes[currentScene];

  if (event.key === "Escape") {
    showStart();
  }

  if (event.key === "Backspace") {
    goBack();
  }

  if (!scene || !scene.choices) {
    return;
  }

  if (event.key === "1" || event.key === "2") {
    const choice = scene.choices[Number(event.key) - 1];
    if (choice) {
      historyStack.push(currentScene);
      renderScene(choice.target);
    }
  }
});

window.addEventListener("hashchange", () => {
  const sceneId = window.location.hash.replace("#", "");
  if (sceneId === "start") {
    showStart();
  } else if (scenes[sceneId] && sceneId !== currentScene) {
    historyStack = [];
    renderScene(sceneId, "back");
  }
});

const hashScene = window.location.hash.replace("#", "");
if (scenes[hashScene]) {
  renderScene(hashScene, "back");
} else {
  showStart();
}
