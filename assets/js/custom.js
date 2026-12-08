
// Laboratory Work 11 - JavaScript Forms

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (!form) {
    return;
  }

  const fields = {
    firstName: document.getElementById("firstName"),
    lastName: document.getElementById("lastName"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    address: document.getElementById("address"),
    ratingDesign: document.getElementById("ratingDesign"),
    ratingContent: document.getElementById("ratingContent"),
    ratingExperience: document.getElementById("ratingExperience")
  };

  const submitButton = document.getElementById("submitButton");
  const clearButton = document.getElementById("clearButton");
  const results = document.getElementById("formResults");

  function validateField(name) {
    const field = fields[name];
    const error = document.getElementById(name + "Error");
    const value = field.value.trim();
    let message = "";

    if (!value) {
      message = "This field is required.";
    } else if (name === "firstName" || name === "lastName") {
      if (!/^[\p{L}]+$/u.test(value)) {
        message = "Please use letters only.";
      }
    } else if (name === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = "Please enter a valid email address.";
      }
    } else if (name === "phone") {
      const digits = value.replace(/\D/g, "");
      if (!/^3706\d{7}$/.test(digits)) {
        message = "Enter a Lithuanian mobile number: +370 6xx xxxxx.";
      }
    } else if (name.startsWith("rating")) {
      const number = Number(value);
      if (!Number.isInteger(number) || number < 1 || number > 10) {
        message = "Please enter a whole number from 1 to 10.";
      }
    } else if (name === "address" && value.length < 2) {
      message = "Please enter a valid address.";
    }

    error.textContent = message;
    field.classList.toggle("is-invalid", message !== "");
    field.classList.toggle("is-valid", message === "");

    return message === "";
  }

  function formatPhone() {
    let digits = fields.phone.value.replace(/\D/g, "");

    if (digits.startsWith("370")) digits = digits.slice(3);
    if (digits.startsWith("0")) digits = digits.slice(1);

    digits = digits.slice(0, 8);

    if (!digits) {
      fields.phone.value = "";
      return;
    }

    fields.phone.value =
      "+370 " + digits.slice(0, 3) +
      (digits.length > 3 ? " " + digits.slice(3) : "");
  }

  function updateButton() {
    const valid = Object.keys(fields).every(validateField);
    submitButton.disabled = !valid;
  }

  Object.keys(fields).forEach(function (name) {
    fields[name].addEventListener("input", function () {
      if (name === "phone") formatPhone();
      validateField(name);
      updateButton();
    });

    fields[name].addEventListener("blur", function () {
      validateField(name);
      updateButton();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!Object.keys(fields).every(validateField)) {
      updateButton();
      return;
    }

    const data = {};
    Object.keys(fields).forEach(function (name) {
      data[name] = fields[name].value.trim();
    });

    const average = (
      Number(data.ratingDesign) +
      Number(data.ratingContent) +
      Number(data.ratingExperience)
    ) / 3;

    console.log("Submitted form data:", data);
    console.log("Average rating:", average.toFixed(2));

    results.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Submitted Information";
    results.appendChild(heading);

    Object.entries(data).forEach(function ([key, value]) {
      const paragraph = document.createElement("p");
      paragraph.textContent =
        key + ": " + value;
      results.appendChild(paragraph);
    });

    const averageLine = document.createElement("p");
    averageLine.textContent =
      fields.firstName.value.trim() + " " +
      fields.lastName.value.trim() + ": " +
      average.toFixed(2);

    results.appendChild(averageLine);
  });

  clearButton.addEventListener("click", function () {
    form.reset();

    Object.keys(fields).forEach(function (name) {
      fields[name].classList.remove("is-invalid", "is-valid");
      document.getElementById(name + "Error").textContent = "";
    });

    results.replaceChildren();
    submitButton.disabled = true;
  });

  submitButton.disabled = true;
});
