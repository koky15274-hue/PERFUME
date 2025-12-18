// ================= SHOW TOAST =================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 2500);
}

// ================= FORM SUBMIT =================
function handleSubmit(event) {
  event.preventDefault();

  // get values
  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();

  // simple validation
  if (name === "" || email === "" || phone === "" || password === "") {
    showToast("Please fill all required fields");
    return false;
  }

  // fake save success
  showToast("Changes saved successfully ✅");
  return false;
}

// ================= RESET FORM =================
function resetForm() {
  document.getElementById("accountForm").reset();
  showToast("Form reset");
}

// ================= SHOW TODAY DATE =================
function showToday() {
  const todayEl = document.getElementById("today");
  if (!todayEl) return;

  const today = new Date();
  const options = { day: "numeric", month: "short", year: "numeric" };
  todayEl.textContent = today.toLocaleDateString("en-US", options);
}

showToday();
