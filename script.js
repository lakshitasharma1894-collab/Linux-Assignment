// Data comes from data.js. Each assignment is a metro line, each question a station.
const $ = (id) => document.getElementById(id);
let line = 0, stop = 0;

function button(text, onClick) {
  const b = document.createElement("button");
  b.textContent = text;
  b.onclick = onClick;
  return b;
}

assignments.forEach((a, i) => {
  const b = button((i + 1) + ". " + a.title, () => show(i, 0));
  b.style.setProperty("--c", "hsl(" + (i * 47 + 265) % 360 + " 60% 36%)");
  $("lines").appendChild(b);
});

function show(i, k) {
  line = i;
  stop = k;
  const items = assignments[i].items;
  const item = items[k];
  document.body.style.setProperty("--line-colour", $("lines").children[i].style.getPropertyValue("--c"));
  [...$("lines").children].forEach((b, n) => b.classList.toggle("active", n === i));

  $("track").innerHTML = "";
  items.forEach((it, n) => {
    const b = button(it.n || "Q1", () => show(i, n));
    if (n === k) b.className = "active";
    $("track").appendChild(b);
  });
  // slide the track so the current station is in view
  const here = $("track").children[k];
  $("track").scrollLeft = here.offsetLeft - $("track").clientWidth / 2 + here.offsetWidth / 2;

  $("question").textContent = item.q;
  $("cmd-label").textContent = item.label;
  $("cmd").textContent = item.cmd;
  $("out").textContent = item.out;
  $("prev").disabled = i === 0 && k === 0;
  $("next").disabled = i === assignments.length - 1 && k === items.length - 1;
}

// at the first or last question, move on to the neighbouring assignment
$("prev").onclick = () => {
  if (stop > 0) show(line, stop - 1);
  else show(line - 1, assignments[line - 1].items.length - 1);
};
$("next").onclick = () => {
  if (stop < assignments[line].items.length - 1) show(line, stop + 1);
  else show(line + 1, 0);
};
show(0, 0);
