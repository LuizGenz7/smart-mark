export function validate({form = {}, isLogin = true}) {
  const { name, email, pass, sch, classId, signupCode } = form;
  // Email regex (simple but effective)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !pass) {
    return "Email and password are required";
  }

  if (!emailRegex.test(email)) {
    return "Invalid email format";
  }

  if (pass.length < 6) {
    return "Password must be at least 6 characters";
  }

  // Extra checks for SIGNUP
  if (!isLogin) {
    if (!name) return "Full name is required";
    if (!sch) return "School code is required";
    if (!classId) return "Class is required";
    if (!pass) return "Password is required";
    if (!signupCode) return "Go-ahead code is required";
  }

  return null; // ✅ valid
}