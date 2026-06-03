const passwordInput = document.getElementById("password");
const toggleBtn = document.querySelector(".toggle-password");
const iconEye = toggleBtn.querySelector(".icon-eye");
const iconEyeOff = toggleBtn.querySelector(".icon-eye-off");

toggleBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  iconEye.hidden = isHidden;
  iconEyeOff.hidden = !isHidden;
  toggleBtn.setAttribute(
    "aria-label",
    isHidden ? "Hide password" : "Show password"
  );
  toggleBtn.title = isHidden ? "Hide password" : "Show password";
});
