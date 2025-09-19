// ---------------- SIGN UP ----------------
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = signupForm.querySelectorAll("input")[0].value;
    const email = signupForm.querySelectorAll("input")[1].value;
    const password = signupForm.querySelectorAll("input")[2].value;

    const user = { name, email, password };
    localStorage.setItem("studentUser", JSON.stringify(user));

    alert("Account created successfully! Please login.");
    window.location.href = "login.html";
  });
}

// ---------------- LOGIN ----------------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = loginForm.querySelectorAll("input")[0].value;
    const password = loginForm.querySelectorAll("input")[1].value;

    const storedUser = JSON.parse(localStorage.getItem("studentUser"));

    if (storedUser && storedUser.email === email && storedUser.password === password) {
      alert("Login successful!");
      localStorage.setItem("loggedIn", "true");
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid email or password!");
    }
  });
}

// ---------------- COURSE REGISTRATION ----------------
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const courseName = registerForm.querySelectorAll("input")[0].value;
    const courseCode = registerForm.querySelectorAll("input")[1].value;

    let courses = JSON.parse(localStorage.getItem("courses")) || [];
    courses.push(`${courseName} (${courseCode})`);
    localStorage.setItem("courses", JSON.stringify(courses));

    alert("Course registered successfully!");
  });
}

// ---------------- DASHBOARD ----------------
if (window.location.pathname.includes("dashboard.html")) {
  const user = JSON.parse(localStorage.getItem("studentUser"));
  if (!localStorage.getItem("loggedIn")) {
    alert("Please log in first!");
    window.location.href = "login.html";
  }

  if (user) {
    document.getElementById("studentName").innerText = user.name;
  }

  const courses = JSON.parse(localStorage.getItem("courses")) || [];
  const list = document.getElementById("courseList");
  courses.forEach(c => {
    const li = document.createElement("li");
    li.textContent = c;
    list.appendChild(li);
  });

  // Logout button
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("loggedIn");
      window.location.href = "login.html";
    });
  }
}
