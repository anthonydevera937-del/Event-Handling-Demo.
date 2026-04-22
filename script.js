// Access DOM Elements
const output = document.getElementById('output');
const clickBtn = document.getElementById('clickBtn');
const textInput = document.getElementById('textInput');
const colorSelect = document.getElementById('colorSelect');
const hoverBox = document.getElementById('hoverBox');
const demoForm = document.getElementById('demoForm');
const keyDisplay = document.getElementById('keyDisplay');
const formInput = document.getElementById('formName');

// 1. Click Event
clickBtn.addEventListener('click', () => {
    output.textContent = "Button was clicked!";
});

// 2. Input Event
textInput.addEventListener('input', (e) => {
    output.textContent = `You are typing: ${e.target.value}`;
});

// 3. Change Event
colorSelect.addEventListener('change', (e) => {
    output.textContent = `Selected color: ${e.target.value}`;
});

// 4. Submit Event
demoForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    const name = document.getElementById('formName').value;
    output.textContent = `Form submitted! Hello, ${name}`;
    demoForm.reset();
});

// 5. Keyup Event
document.addEventListener('keyup', (e) => {
    keyDisplay.textContent = e.key;
});

// 6. Mouseover and Mouseout Events
hoverBox.addEventListener('mouseover', () => {
    hoverBox.textContent = "Mouse is over!";
    hoverBox.style.backgroundColor = "#28a745";
    hoverBox.style.color = "white";
});

hoverBox.addEventListener('mouseout', () => {
    hoverBox.textContent = "Hover over me!";
    hoverBox.style.backgroundColor = "transparent";
    hoverBox.style.color = "black";
});

// 7. Focus and Blur Events
formInput.addEventListener('focus', () => {
    formInput.style.border = "2px solid #ffc107";
});

formInput.addEventListener('blur', () => {
    formInput.style.border = "1px solid #ccc";
});