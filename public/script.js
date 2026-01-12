const saveEl = document.getElementById('save-el');
const inputEl = document.getElementById('input-el');
const textfield = document.getElementById("text");

saveEl.addEventListener('click', function() {
    textfield.textContent = inputEl.value;
});

