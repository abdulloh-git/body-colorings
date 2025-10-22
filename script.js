let items = document.querySelectorAll(".item");
for (let i = 0; i < items.length; i++) {
    let element = items[i];
    element.style.background = element.getAttribute("data-bg");
    element.addEventListener("click", () => {
        body.style.background = element.style.background;
    });
}