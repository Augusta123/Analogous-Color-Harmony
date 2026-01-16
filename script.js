// Simplified JavaScript for Premium Color Generator

const boxes = document.querySelectorAll('.color-box');
const generateBtn = document.getElementById('generate-btn');

// Configuration
const SATURATION = 70;
const LIGHTNESS = 50;
const STEPS = [-30, -15, 0, 15, 30]; // Analogous hue offsets

// Function to update color boxes
function updateColors() {
    const baseHue = Math.floor(Math.random() * 360);

    boxes.forEach((box, index) => {
        const hue = (baseHue + STEPS[index] + 360) % 360; // wrap around 0-360
        box.style.backgroundColor = `hsl(${hue}, ${SATURATION}%, ${LIGHTNESS}%)`;
        box.textContent = `hsl(${hue},${SATURATION}%,${LIGHTNESS}%)`;
        box.style.color = LIGHTNESS > 50 ? '#000' : '#fff';
    });
}

// Copy color code on box click
boxes.forEach(box => {
    box.addEventListener('click', () => {
        navigator.clipboard.writeText(box.textContent);
        alert(`Copied ${box.textContent}`);
    });
});

// Button click event to generate new palette
generateBtn.addEventListener('click', updateColors);

// Initial run
updateColors();
