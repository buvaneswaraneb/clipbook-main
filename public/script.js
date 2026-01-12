const saveEl = document.getElementById('save-el');
const inputEl = document.getElementById('input-el');
const textfield = document.getElementById("text");

// Load saved text when page opens
window.addEventListener("load", function () {
    const savedText = localStorage.getItem("note");
    if (savedText) {
        textfield.textContent = savedText;
        inputEl.value = savedText;
    }
});

// Save text on button click 
saveEl.addEventListener('click', function() {
    const value = inputEl.value;
    textfield.textContent = value;
    localStorage.setItem("note", value);
});
