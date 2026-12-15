var WHATSAPP = "5537999666482", INSTAGRAM = "https://www.instagram.com/usesolluna_/";
document.querySelectorAll(".wa").forEach(function (a) {
    var p = a.getAttribute("data-p");
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(p ? "Olá! Tenho interesse na peça " + p + ". Pode me passar mais informações?" : "Olá! Gostaria de fazer uma encomenda."); a.target = "_blank"; a.rel = "noopener"
});
document.querySelectorAll(".il").forEach(function (a) { a.href = INSTAGRAM; a.target = "_blank"; a.rel = "noopener" });
var b = document.querySelector(".burger"), m = document.getElementById("menu");
b.addEventListener("click", function () { var o = m.classList.toggle("open"); b.setAttribute("aria-expanded", o) });
m.addEventListener("click", function (e) { if (e.target.tagName === "A") { m.classList.remove("open"); b.setAttribute("aria-expanded", "false") } });
document.querySelectorAll(".filters button").forEach(function (btn) {
    btn.addEventListener("click", function () {
        document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", x === btn) });
        var f = btn.dataset.f; document.querySelectorAll(".item").forEach(function (i) { i.classList.toggle("hide", f !== "all" && i.dataset.cat.split(" ").indexOf(f) < 0) })
    })
});
var d = document.createElement("dialog"), g = document.createElement("img");
d.style.cssText = "padding:0;border:0"; g.style.maxHeight = "85vh";
d.appendChild(g); document.body.appendChild(d);
d.addEventListener("click", function () { d.close() });
document.querySelectorAll(".item img").forEach(function (img) {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", function () { g.src = img.src; g.alt = img.alt; d.showModal() });
});