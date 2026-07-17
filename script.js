document.addEventListener("DOMContentLoaded", function () {
  setupContactForms();
  setupBmiCalculator();
});

function setupContactForms() {
  const forms = document.querySelectorAll(".contact-form");

  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = form.querySelector('[name="name"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const message = form.querySelector('[name="message"]').value.trim();
      const feedback = form.querySelector(".form-message");

      if (!name || !email || !message) {
        showFormMessage(feedback, "Please complete all fields.", "error");
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage(feedback, "Please enter a valid email address.", "error");
        return;
      }

      showFormMessage(
        feedback,
        "Thank you! This demo form passed validation.",
        "success"
      );
      form.reset();
    });
  });
}

function showFormMessage(element, text, type) {
  element.textContent = text;
  element.classList.remove("success", "error");
  element.classList.add(type);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setupBmiCalculator() {
  const form = document.querySelector("#bmi-form");
  if (!form) return;

  const result = document.querySelector("#bmi-result");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const height = Number(document.querySelector("#height").value);
    const weight = Number(document.querySelector("#weight").value);

    if (!height || !weight) {
      result.textContent = "Please enter both height and weight.";
      return;
    }

    if (height < 50 || height > 250 || weight < 10 || weight > 400) {
      result.textContent = "Please enter realistic values.";
      return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const category = getBmiCategory(bmi);

    result.textContent =
      "Your BMI is " + bmi.toFixed(1) + ". Category: " + category + ".";
  });

  form.addEventListener("reset", function () {
    window.setTimeout(function () {
      result.textContent = "Your result will appear here.";
    }, 0);
  });
}

function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return "Underweight";
  } else if (bmi < 25) {
    return "Normal";
  } else if (bmi < 30) {
    return "Overweight";
  } else {
    return "Obese";
  }
}
