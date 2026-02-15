var modal = document.querySelector(".hamburger-menu");
var btn = document.querySelector("button.hamburger-btn");

function openModal() {
    if (!modal.classList.contains("show-menu")) {
        modal.classList.add("show-menu");
        btn.setAttribute("aria-expanded", "true");
    }
    else {
        document.activeElement.blur()
        modal.classList.remove("show-menu");
        btn.setAttribute("aria-expanded", "false");
        modal.focus()
    }
}

function closeModal() {
    document.activeElement.blur()
    modal.classList.remove("show-menu");
    btn.setAttribute("aria-expanded", "false");
}

btn.onclick = openModal

document.onkeyup = function(e) {
    if (e.key !== "Escape") {
        return;
    }
    var focusBtn = modal.contains(document.activeElement);
    closeModal();
    if (focusBtn) {
        btn.focus();
    }
}   

document.onclick = function(e) {
    if (e.target !== btn && e.target !== modal && !modal.contains(e.target)) {
        closeModal()
    }   
}