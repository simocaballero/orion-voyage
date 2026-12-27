const agencyRequest = document.querySelector("[data-project-form]");
const agencyModes = agencyRequest?.querySelector("[data-project-modes]");
if (agencyModes) {
    const circuitField = agencyRequest.querySelector("[data-project-circuit]");
    const circuit = circuitField.querySelector("select");
    const itinerary = agencyRequest.querySelector("[data-project-itinerary]");
    const updateProject = () => {
        const adapting = agencyRequest.elements.mode.value === "circuit";
        circuitField.hidden = !adapting;
        circuit.disabled = !adapting;
        circuit.required = adapting;
        itinerary.required = !adapting;
    };
    agencyModes.addEventListener("change", updateProject);
    updateProject();
}

const featureGallery = document.querySelector("[data-feature-gallery]");
const featureThumbnails = featureGallery?.querySelectorAll("[data-feature-thumb]");
if (featureThumbnails?.length) {
    const track = featureGallery.querySelector("[data-feature-track]");
    const slides = Array.from(track.children);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    featureThumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener("click", event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            track.scrollBy({
                left: slides[index].getBoundingClientRect().left - track.getBoundingClientRect().left,
                behavior: reducedMotion.matches ? "auto" : "smooth"
            });
        });
    });

    if (window.IntersectionObserver) {
        const observer = new IntersectionObserver(entries => {
            const active = entries.find(entry => entry.intersectionRatio >= 0.75);
            if (!active) return;
            const index = slides.indexOf(active.target);
            featureThumbnails.forEach((thumbnail, i) => {
                if (i === index) thumbnail.setAttribute("aria-current", "true");
                else thumbnail.removeAttribute("aria-current");
            });
        }, { root: track, threshold: 0.75 });
        slides.forEach(slide => observer.observe(slide));
    }
}

if (window.IntersectionObserver && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const target = entry.target;
            observer.unobserve(target);
            if (target instanceof HTMLImageElement && !target.complete) {
                target.addEventListener("load", () => target.classList.add("agency-in-view"), { once: true });
            } else {
                target.classList.add("agency-in-view");
            }
        }
    }, { threshold: 0.18 });
    document.querySelectorAll("[data-agency-motion]").forEach(element => observer.observe(element));
}
