let isSignup = true;

  function toggleForm() {
    isSignup = !isSignup;
    document.getElementById("title").innerText = isSignup ? "Signup" : "Login";
    document.querySelector(".toggle").innerText =
      isSignup ? "Already have account? Login" : "Don't have account? Signup";
  }

  function submitForm() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    if (isSignup) {
      localStorage.setItem("username", username);
      localStorage.setItem("password", password);
      alert("Signup successful! Now login.");
      toggleForm();
    } else {
      let storedUser = localStorage.getItem("username");
      let storedPass = localStorage.getItem("password");

      if (username === storedUser && password === storedPass) {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "welcome.html";
      } else {
        alert("Invalid login");
      }
    }
  }
    // window.location.href = "welcome.html";