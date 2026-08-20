const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    clearErrors();

    const name = document.getElementById("customerName").value.trim();

    const email = document.getElementById("customerEmail").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const date = document.getElementById("orderDate").value;

    const time = document.getElementById("orderTime").value;

    const address = document.getElementById("address").value.trim();

    let valid = true;

    /* Name */

    if (name.length < 3) {
      showError("nameError", "Please enter your name.");

      valid = false;
    }

    /* Email */

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      showError("emailError", "Enter a valid email.");

      valid = false;
    }

    /* Phone */

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
      showError("phoneError", "Enter a valid 10-digit phone number.");

      valid = false;
    }

    /* Date */

    if (!date) {
      showError("dateError", "Select an order date.");

      valid = false;
    }

    /* Time */

    if (!time) {
      showError("timeError", "Select an order time.");

      valid = false;
    }

    /* Address */

    if (address.length < 10) {
      showError("addressError", "Please enter a complete address.");

      valid = false;
    }

    /* Success */

    if (valid) {
      const message = document.getElementById("formMessage");

      message.innerHTML = `

                    <div style="
                        background:#dcfce7;
                        color:#166534;
                        padding:15px;
                        border-radius:10px;
                        margin-top:20px;
                    ">

                        Order request submitted successfully!

                        <br>

                        We will contact you shortly.

                    </div>

                `;

      orderForm.reset();
    }
  });
}

/* ================= ERROR ================= */

function showError(id, message) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = message;
  }
}

/* ================= CLEAR ================= */

function clearErrors() {
  document
    .querySelectorAll(".form-group small")
    .forEach((element) => (element.textContent = ""));

  const message = document.getElementById("formMessage");

  if (message) {
    message.innerHTML = "";
  }
}
