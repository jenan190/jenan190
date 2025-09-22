//التحقق من تسجيل الدخول 
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".login-container form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault(); 

      const email = loginForm.querySelector("input[type='email']");
      const password = loginForm.querySelector("input[type='password']");

      
      if (!email.value.includes("@") || password.value.length < 6) {
        alert("تأكد من كتابة بريد إلكتروني صحيح وكلمة مرور (٦ أحرف على الأقل)");
      } else {
        alert(" تم تسجيل الدخول بنجاح!");
        loginForm.submit();
      }
    });
  }

  // تغيير لون الفوتر
  const footer = document.querySelector("footer");
  if (footer) {
    footer.addEventListener("mouseenter", () => {
      footer.style.backgroundColor = "#e67e22"; 
    });
    footer.addEventListener("mouseleave", () => {
      footer.style.backgroundColor = "#2c3e50"; 
    });
  }

  //  تغيير لون الحقول في صفحة التسجيل
  const signupInputs = document.querySelectorAll(".signup-container input");
  signupInputs.forEach(input => {
    input.addEventListener("focus", () => {
      input.style.backgroundColor = "#fffbe6";
    });
    input.addEventListener("blur", () => {
      input.style.backgroundColor = "#fff"; 
    });
  });
});
// رسالة ترحيب ط
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;
  if (path.includes("index.html")) {
    alert("مرحبــًا بك في متجر سطور ");
  }
});



