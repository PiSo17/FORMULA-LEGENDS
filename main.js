"use strict";

// Efecto interactivo de la sección de reglas de la página principal.
document.addEventListener("DOMContentLoaded", () => {
    const raceRules = document.querySelector(".race-rules");
    const supportsPointerEffect = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!raceRules || !supportsPointerEffect) return;

    raceRules.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;

        const bounds = raceRules.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;

        const mouseX = ((event.clientX - bounds.left) / bounds.width) * 100;
        const mouseY = ((event.clientY - bounds.top) / bounds.height) * 100;

        raceRules.style.setProperty("--mouse-x", `${mouseX}%`);
        raceRules.style.setProperty("--mouse-y", `${mouseY}%`);
    });

    raceRules.addEventListener("pointerleave", () => {
        raceRules.style.setProperty("--mouse-x", "50%");
        raceRules.style.setProperty("--mouse-y", "56%");
    });
});
