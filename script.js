console.log("Agrowth System carregado.");

const graph =
document.querySelector(".graph");

const bars =
document.querySelectorAll(".graph div");

const heights =
["40%", "60%", "75%", "90%", "80%", "100%"];

bars.forEach((bar, index) => {

  bar.style.height =
  heights[index];

});

graph.addEventListener("mouseenter", () => {

  bars.forEach((bar) => {

    const random =
    Math.floor(Math.random() * 70) + 30;

    bar.style.height =
    random + "%";

  });

});

graph.addEventListener("mouseleave", () => {

  bars.forEach((bar, index) => {

    bar.style.height =
    heights[index];

  });

});

document.addEventListener("mousemove", (e) => {

  const blur =
  document.querySelector(".blur");

  blur.style.transform =
  `translate(
    ${e.clientX / 25}px,
    ${e.clientY / 25}px
  )`;

});