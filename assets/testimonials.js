// Real client reviews shown on the home page.
// Add one object per review. While this list is empty the section stays hidden.
// Only add reviews that clients have actually given you, with their permission.
//
//   { quote: "They captured every moment of our wedding.", name: "Priya & Rahul", occasion: "Wedding, Dec 2025" },
window.KD_TESTIMONIALS = [
];

(function () {
  var list = window.KD_TESTIMONIALS || [];
  var sec = document.getElementById("testimonials");
  var grid = document.getElementById("testimonials-grid");
  if (!sec || !grid || !list.length) return;
  list.forEach(function (t) {
    var fig = document.createElement("figure");
    fig.className = "tm-card";
    var bq = document.createElement("blockquote"); bq.textContent = t.quote;
    var cap = document.createElement("figcaption");
    cap.textContent = t.name + (t.occasion ? " \u00b7 " + t.occasion : "");
    fig.appendChild(bq); fig.appendChild(cap); grid.appendChild(fig);
  });
  sec.hidden = false;
})();
