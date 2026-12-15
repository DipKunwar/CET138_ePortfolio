document.getElementById("html-validation-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("applicant-name").value.trim();
  const track = document.getElementById("role-track").selectedOptions[0].text;
  document.getElementById("form-output").textContent =
    `Native HTML5 validation passed for ${name} (${track}).`;
});
