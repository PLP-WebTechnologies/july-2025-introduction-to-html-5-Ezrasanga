const button = document.getElementById("myButton");
button.addEventListener("click", function() {
    alert("Button was clicked!");
});

const button2 = document.getElementById("myButton2");
let output = document.getElementById("myParagraph");
button2.addEventListener("mouseover", function() {
    output.innerHTML = "Button 2 was hovered!";
});

const input = document.getElementById("myInput");
// Log key presses in the input field
input.addEventListener("keydown", function(event) {
    console.log(`Key pressed: ${event.key}`);
});
// Change background color on focus and blur
input.addEventListener("focus", function() {
    this.style.background = "lightblue";
});
input.addEventListener("blur", function() {
    this.style.background = "ghostwhite";
});
// Toggle dark mode
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

// Drag and Drop functionality
const dropArea = document.getElementById("dropArea");
const dragImage = document.getElementById("dragImage");
dropArea.addEventListener("dragover", function(event) {
    event.preventDefault();
    this.style.background = "lightgrey";
});

dropArea.addEventListener("dragleave", function(event) {
    this.style.background = "white";
});

dropArea.addEventListener("drop", function(event) {
    event.preventDefault();
    this.style.background = "white";
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.createElement("img");
            img.src = e.target.result;
            dropArea.appendChild(img);
        };
        reader.readAsDataURL(files[0]);
    }
});