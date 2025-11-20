function formatJSON() {
  const input = document.getElementById("jsonInput");
  const error = document.getElementById("errorMessage");
 
  try {
    const parsed = JSON.parse(input.value);
    input.value = JSON.stringify(parsed, null, 4); // Beautify
    error.textContent = "";
  } catch (e) {
    error.textContent = "Invalid JSON: " + e.message;
  }
}

function minifyJSON() {
  const input = document.getElementById("jsonInput");
  const error = document.getElementById("errorMessage");

  try {
    const parsed = JSON.parse(input.value);
    input.value = JSON.stringify(parsed); // Minify
    error.textContent = "";
  } catch (e) {
    error.textContent = "Invalid JSON: " + e.message;
  }
}

function validateJSON() {
  const input = document.getElementById("jsonInput");
  const error = document.getElementById("errorMessage");

  try {
    JSON.parse(input.value);
    error.textContent = "Valid JSON";
    error.style.color = "green";
  } catch (e) {
    error.style.color = "red";
    error.textContent = "Invalid JSON: " + e.message;
  }
}