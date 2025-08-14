   let box = document.getElementById("container");

        box.addEventListener("click", () =>
            box.innerText = "Clicked!!");
        box.addEventListener("dblclick", () =>
            box.style.backgroundColor = "Skyblue");
        box.addEventListener("dblclick", () =>
            box.innerText = "Double clicked!!");
        box.addEventListener("mousemove", () =>
            box.innerText = "hiii");
        box.addEventListener("mouseover", () =>
            box.style.backgroundColor = "orange");
        box.addEventListener("mouseout", () =>
            box.innerText = "Mouse Out");
        box.addEventListener("mouseenter", () =>
            box.innerText = "Mouse Enter");
        box.addEventListener("mouseleave", () =>
            box.innerText = "Bye");