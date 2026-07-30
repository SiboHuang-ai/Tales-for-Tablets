const spreads = [
  {
    chapter: "A Red Dot",
    art: "assets/spread-1-night-idea.png",
    bookClass: "copy-light",
    hint: "Tap Johnny’s telescope to zoom in on Mars!",
    left: `<div class="story-copy"><span class="kicker">One clear night</span><h2>A red dot winked above the rooftops.</h2><p>Johnny squinted through his cardboard telescope. “That’s <strong>Mars!</strong>” he gasped. And just like that, an enormous idea landed in his head.</p><span class="page-number">1</span></div>`,
    right: `<div class="scene telescope-scene"><button class="art-hotspot telescope-hotspot" aria-label="Look through Johnny's telescope"><span>Look!</span></button><span class="page-number">2</span></div>`,
    init() {
      document.querySelector(".telescope-hotspot").onclick = function() {
        playEffect("magic");
        const zoom = document.createElement("div");
        zoom.className = "mars-zoom-overlay";
        zoom.innerHTML = `<div class="zoom-stars"></div><div class="zoom-mars"><span></span></div><div class="zoom-copy"><small>JOHNNY’S VIEW</small><b>Mars!</b></div><button class="zoom-back" aria-label="Back to the story">← Back</button>`;
        book.appendChild(zoom);
        document.querySelector("#prevPage").disabled = true;
        document.querySelector("#nextPage").disabled = true;
        requestAnimationFrame(() => zoom.classList.add("show"));
        zoom.querySelector(".zoom-back").onclick = () => {
          zoom.classList.remove("show");
          document.querySelector("#prevPage").disabled = current === 0;
          document.querySelector("#nextPage").disabled = false;
          setTimeout(() => zoom.remove(), 450);
        };
      };
    }
  },
  {
    chapter: "The Great Supply Hunt",
    art: "assets/spread-2-supplies.png",
    bookClass: "",
    hint: "Tap the things Johnny is holding to hear them!",
    left: `<div class="story-copy"><span class="kicker">Operation: Find Stuff</span><h2>Johnny searched the whole house.</h2><p>A laundry basket from the hall. A colander from the kitchen. Dad’s leaf blower from the shed. “These look <strong>rocket-ish,”</strong> Johnny decided.</p><span class="page-number">3</span></div>`,
    right: `<div class="scene supplies-scene"><div class="sound-counter">Sounds: <b id="foundCount">0</b>/3</div><button class="art-hotspot held-colander" aria-label="Hear the metal colander"><span>Clang!</span></button><button class="art-hotspot held-tape" aria-label="Hear the tape"><span>Rip!</span></button><button class="art-hotspot held-blower" aria-label="Hear the leaf blower"><span>Vrooom!</span></button><span class="page-number">4</span></div>`,
    init() {
      let count = 0;
      document.querySelectorAll(".supplies-scene .art-hotspot").forEach(item => item.onclick = () => {
        playEffect(item.classList.contains("held-blower") ? "blower" : item.classList.contains("held-tape") ? "tape" : "metal");
        item.classList.remove("sounding"); void item.offsetWidth; item.classList.add("sounding");
        if (!item.dataset.played) {
          item.dataset.played = "true"; count++;
          document.querySelector("#foundCount").textContent = count;
          if (count === 3) celebrate("You heard every supply!");
        }
      });
    }
  },
  {
    chapter: "Garage Engineering",
    art: "assets/spread-3-garage-stage-1.png",
    bookClass: "copy-right-light",
    hint: "Tap Johnny’s hammer three times to build!",
    left: `<div class="scene staged-build"><button class="art-hotspot hammer-hotspot" aria-label="Tap Johnny's hammer"><span>Tap!</span></button><div class="build-meter"><i></i><b>1 of 3</b></div><div class="johnny-cheer">“We did it!”</div><div class="confetti" aria-hidden="true"></div><span class="page-number">5</span></div>`,
    right: `<div class="story-copy"><span class="kicker">Clank! Bonk! Tape!</span><h2>Johnny built all afternoon.</h2><p>Buster watched from the garage rug. One eyebrow rose at the colander. The other rose at the leaf blower. Buster was not an engineer, but he had <strong>concerns.</strong></p><span class="page-number">6</span></div>`,
    init() {
      const stages = ["assets/spread-3-garage-stage-1.png", "assets/spread-3-garage-stage-2.png", "assets/spread-3-garage.png"];
      let stage = 0;
      const hammer = document.querySelector(".hammer-hotspot");
      hammer.onclick = () => {
        playEffect("hammer");
        hammer.classList.remove("hammering"); void hammer.offsetWidth; hammer.classList.add("hammering");
        if (stage < 2) {
          stage++;
          spreadArt.classList.add("stage-change");
          setTimeout(() => { spreadArt.src = stages[stage]; spreadArt.classList.remove("stage-change"); }, 180);
          document.querySelector(".build-meter b").textContent = `${stage + 1} of 3`;
          document.querySelector(".build-meter i").style.width = `${(stage + 1) * 33.34}%`;
        } else if (!hammer.dataset.finished) {
          hammer.dataset.finished = "true";
          document.querySelector(".johnny-cheer").classList.add("show");
          launchConfetti(document.querySelector(".confetti"));
          celebrate("We did it!");
        }
      };
    }
  },
  {
    chapter: "More Whoosh Than Science",
    art: "assets/spread-4-launch.png",
    bookClass: "copy-light",
    hint: "Press the red button. Brace yourself!",
    left: `<div class="story-copy"><span class="kicker">Three… two… probably fine!</span><h2>Johnny launched with great enthusiasm.</h2><p>The rocket rattled. The garage shook. Buster hid behind a flowerpot. There was much more <strong>WHOOSH</strong> than there was engineering.</p><span class="page-number">7</span></div>`,
    right: `<div class="scene launch-scene"><div class="stars"></div>${rocketHTML()}<div class="smoke">● ● ●</div><button class="launch-button paper-control"><span>WHOOSH!</span></button><span class="page-number">8</span></div>`,
    init() {
      document.querySelector(".launch-button").onclick = function() {
        if (this.disabled) return;
        this.disabled = true; playEffect("rocket");
        book.classList.add("launch-shake");
        document.querySelector(".rocket").classList.add("launch");
        document.querySelector(".smoke").classList.add("go");
        setTimeout(() => book.classList.remove("launch-shake"), 2300);
        setTimeout(() => celebrate("More enthusiasm than engineering!"), 800);
      };
    }
  },
  {
    chapter: "Mars, At Last",
    art: "assets/spread-5-mars.png",
    bookClass: "",
    hint: "Tap Johnny's backpack to check for snacks.",
    left: `<div class="scene mars-scene snack-scene"><div class="mars-ground"></div><div class="crater c1"></div><div class="crater c2"></div><div class="flag"><div class="flag-cloth"></div></div><button class="snack-bag paper-control" aria-label="Check Johnny's backpack"><span class="bag-pocket"></span></button><div class="empty-snacks">Nothing but<br><b>one crumb.</b></div><span class="page-number">9</span></div>`,
    right: `<div class="story-copy"><span class="kicker">Bump… bounce… Mars!</span><h2>Johnny had made it.</h2><p>He planted his flag, admired the red dust, and reached into his backpack to celebrate. Map? Yes. Socks? Two. Snacks? <strong>Oh no.</strong> Johnny had forgotten every single snack.</p><span class="page-number">10</span></div>`,
    init() {
      document.querySelector(".snack-bag").onclick = function() {
        this.classList.add("open");
        document.querySelector(".empty-snacks").classList.add("show");
        sound("pop"); celebrate("Not a single snack!");
      };
    }
  }
];

function rocketInner() {
  return `<div class="rocket-body"></div><div class="rocket-nose"></div><div class="rocket-window"></div><div class="rocket-fin left"></div><div class="rocket-fin right"></div><div class="flame"></div>`;
}
function rocketHTML() { return `<div class="rocket">${rocketInner()}</div>`; }

let current = 0;
let audioOn = true;
let audioCtx;
const cover = document.querySelector("#cover");
const reader = document.querySelector("#reader");
const leftPage = document.querySelector("#leftPage");
const rightPage = document.querySelector("#rightPage");
const toast = document.querySelector("#toast");
const book = document.querySelector("#book");
const spreadArt = document.querySelector("#spreadArt");
let toastTimer;
let isTurning = false;

function showSpread(index, direction = 1) {
  current = Math.max(0, Math.min(spreads.length - 1, index));
  const spread = spreads[current];
  book.className = `book illustrated ${spread.bookClass}`;
  spreadArt.src = spread.art;
  spreadArt.alt = `Illustration for ${spread.chapter}`;
  leftPage.innerHTML = spread.left; rightPage.innerHTML = spread.right;
  leftPage.className = "page left-page";
  rightPage.className = "page right-page";
  document.querySelector("#chapterLabel").textContent = spread.chapter;
  document.querySelector("#pageCount").textContent = `${current + 1} of ${spreads.length}`;
  document.querySelector("#playHint").innerHTML = `<span>☝</span> ${spread.hint}`;
  document.querySelector("#prevPage").disabled = current === 0;
  document.querySelector("#nextPage").disabled = false;
  document.querySelector("#nextPage").textContent = current === spreads.length - 1 ? "↻" : "›";
  renderProgress();
  spread.init?.();
}

function renderProgress() {
  const track = document.querySelector("#progressTrack");
  track.innerHTML = spreads.map((_, i) => `<button class="progress-dot ${i === current ? "active" : i < current ? "done" : ""}" data-page="${i}" aria-label="Go to part ${i + 1}"></button>`).join("");
  track.querySelectorAll("button").forEach(btn => btn.onclick = () => turnTo(Number(btn.dataset.page)));
}

function turnTo(index) {
  const target = Math.max(0, Math.min(spreads.length - 1, index));
  if (isTurning || target === current) return;
  if (document.querySelector(".mars-zoom-overlay")) return;
  const direction = target > current ? 1 : -1;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showSpread(target, direction);
    return;
  }

  isTurning = true;
  const oldSpread = spreads[current];
  const newSpread = spreads[target];
  const sheet = document.createElement("div");
  sheet.className = `page-turn-sheet ${direction > 0 ? "turn-forward" : "turn-backward"}`;
  const frontContent = direction > 0 ? rightPage.innerHTML : leftPage.innerHTML;
  const oldPosition = direction > 0 ? "right center" : "left center";
  const newPosition = direction > 0 ? "left center" : "right center";
  sheet.innerHTML = `
    <div class="turn-face turn-front" style="background-image:url('${oldSpread.art}');background-position:${oldPosition}">${frontContent}</div>
    <div class="turn-face turn-back" style="background-image:url('${newSpread.art}');background-position:${newPosition}"></div>
    <div class="page-fold-shine"></div>`;
  book.appendChild(sheet);
  book.classList.add("is-page-turning");
  document.querySelector("#prevPage").disabled = true;
  document.querySelector("#nextPage").disabled = true;
  requestAnimationFrame(() => sheet.classList.add("flip"));

  setTimeout(() => {
    showSpread(target, direction);
    sheet.remove();
    book.classList.remove("is-page-turning");
    isTurning = false;
  }, 820);
}

function openReader() {
  resetStory();
  cover.hidden = true; reader.hidden = false; window.scrollTo(0, 0); showSpread(0); sound("magic");
}
function resetStory() {
  current = 0;
  clearTimeout(toastTimer);
  document.querySelector(".mars-zoom-overlay")?.remove();
  book.classList.remove("launch-shake");
  toast.classList.remove("show");
  toast.textContent = "";
}
function closeReader() { resetStory(); reader.hidden = true; cover.hidden = false; window.scrollTo(0, 0); }
function celebrate(message) {
  toast.textContent = `✦ ${message}`; toast.classList.add("show"); sound("magic");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1900);
}

function getAudio() {
  audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playEffect(kind) {
  if (!audioOn) return;
  const ctx = getAudio();
  const now = ctx.currentTime;
  if (kind === "blower" || kind === "tape" || kind === "rocket") {
    const duration = kind === "rocket" ? 2.5 : kind === "blower" ? 1.15 : .42;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (kind === "tape" ? (1 - i / data.length) : 1);
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = buffer;
    filter.type = kind === "tape" ? "highpass" : "lowpass";
    filter.frequency.value = kind === "rocket" ? 260 : kind === "blower" ? 520 : 1800;
    gain.gain.setValueAtTime(kind === "rocket" ? .18 : .11, now);
    gain.gain.exponentialRampToValueAtTime(.001, now + duration);
    source.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    source.start(now); source.stop(now + duration);
    if (kind !== "rocket") return;
    const rumble = ctx.createOscillator(), rumbleGain = ctx.createGain();
    rumble.type = "sawtooth"; rumble.frequency.setValueAtTime(72, now); rumble.frequency.exponentialRampToValueAtTime(38, now + 2.5);
    rumbleGain.gain.setValueAtTime(.12, now); rumbleGain.gain.exponentialRampToValueAtTime(.001, now + 2.5);
    rumble.connect(rumbleGain); rumbleGain.connect(ctx.destination); rumble.start(now); rumble.stop(now + 2.5);
    return;
  }
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  const settings = {
    metal: ["triangle", 980, 540, .5],
    hammer: ["square", 420, 190, .18],
    magic: ["sine", 520, 930, .55],
    pop: ["sine", 420, 650, .3]
  }[kind] || ["sine", 420, 650, .3];
  osc.type = settings[0];
  osc.frequency.setValueAtTime(settings[1], now);
  osc.frequency.exponentialRampToValueAtTime(settings[2], now + settings[3]);
  gain.gain.setValueAtTime(.1, now);
  gain.gain.exponentialRampToValueAtTime(.001, now + settings[3]);
  osc.connect(gain); gain.connect(ctx.destination); osc.start(now); osc.stop(now + settings[3]);
}

function launchConfetti(container) {
  const colors = ["#ffd663", "#e9553f", "#2c8d8c", "#fff8e9", "#e98ba7"];
  container.innerHTML = Array.from({length: 42}, (_, i) =>
    `<i style="--x:${(i * 37) % 100}%;--d:${(i % 7) * .08}s;--r:${(i * 47) % 360}deg;--c:${colors[i % colors.length]}"></i>`
  ).join("");
  container.classList.add("show");
}

function sound(kind) {
  if (!audioOn) return;
  audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
  const now = audioCtx.currentTime, osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination); gain.gain.setValueAtTime(.08, now); gain.gain.exponentialRampToValueAtTime(.001, now + .3);
  const notes = { pop: [420, 650], clink: [760, 980], launch: [120, 45], magic: [520, 880] };
  const [start, end] = notes[kind] || notes.pop;
  osc.frequency.setValueAtTime(start, now); osc.frequency.exponentialRampToValueAtTime(end, now + .25);
  osc.type = kind === "launch" ? "sawtooth" : "sine"; osc.start(now); osc.stop(now + .3);
}

document.querySelector("#openBook").onclick = openReader;
document.querySelector("#backCover").onclick = closeReader;
document.querySelector("#nextPage").onclick = () => {
  if (current === spreads.length - 1) {
    resetStory();
    showSpread(0, -1);
    celebrate("Story restarted — play again!");
  } else {
    turnTo(current + 1);
  }
};
document.querySelector("#prevPage").onclick = () => turnTo(current - 1);
document.querySelector("#soundButton").onclick = function() {
  audioOn = !audioOn; this.classList.toggle("on", audioOn);
  this.innerHTML = `<span>${audioOn ? "♫" : "♪"}</span> Sound ${audioOn ? "on" : ""}`;
  this.setAttribute("aria-label", audioOn ? "Turn sound off" : "Turn sound on");
  if (audioOn) sound("magic");
};
document.querySelectorAll(".cover-star").forEach(star => star.onclick = () => {
  star.classList.remove("pop"); void star.offsetWidth; star.classList.add("pop"); sound("magic");
});
document.addEventListener("keydown", e => {
  if (reader.hidden) return;
  const zoomBack = document.querySelector(".zoom-back");
  if (e.key === "Escape" && zoomBack) { zoomBack.click(); return; }
  if (e.key === "ArrowRight") document.querySelector("#nextPage").click();
  if (e.key === "ArrowLeft") document.querySelector("#prevPage").click();
  if (e.key === "Escape") closeReader();
});
