document.addEventListener("DOMContentLoaded", () => {
    const lines = document.querySelectorAll(".intro-line");
    const slices = document.querySelectorAll(".slice");

    let speed = 80;

    function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    async function typeLine(el, text) {
        el.style.opacity = 1;
        el.innerHTML = "";
        
        for (let i = 0; i < text.length; i++) {
            el.innerHTML += text.charAt(i);
            await sleep(speed);
        }
    }

    async function startStoreIntro() {
        // escribir texto línea por línea
        for (const line of lines) {
            const text = line.dataset.text
            await typeLine(line, text)

            // 👇 AQUÍ VA
            if (line.classList.contains("title")) {
                setTimeout(() => {
                    line.classList.add("active")
                }, 200)
            }
        }

        await sleep(800);

        // animar slices (apertura lateral)
        for (let i = 0; i < slices.length; i++) {
            setTimeout(() => {
                slices[i].classList.add("out");
            }, i * 120);
        }

        await sleep(1000);

        // fade out del intro
        const intro = document.getElementById("store-intro");
        intro.style.opacity = "0";

        await sleep(800);
        intro.style.display = "none";
    }

    startStoreIntro();
});
