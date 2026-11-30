import loginImage from "./assets/panelLogin.png";
import registerImage from "./assets/panelRegister.png";
import registerVerifyImage from "./assets/panelRegisterVerify.png";
import registerDetailsImage from "./assets/panelRegisterDetails.png";
import forgotPasswordImage from "./assets/panelForgotPassword.png";
import resetPasswordImage from "./assets/panelResetPassword.png";
export const loginPanels = {
  "/login": {
    image: loginImage,
    title: "به دنیای یادگیری خوش آمدید!",
    description:
      " با ورود به حساب کاربری‌تان، به محتوای آموزشی، دوره‌ها و ابزارهای پیشرفته دسترسی خواهید داشت. اولین قدم برای رشد و پیشرفت همین‌جاست!",
    back: "/",
    isBackButtonGoHome: true,
  },
};

export const registerPanels = {
  "/register": {
    image: registerImage,
    title: "شروع سفر یادگیری شما از همین‌جاست!",
    description:
      " با ساخت حساب کاربری‌تان، به محتوای آموزشی، دوره‌ها و ابزارهای پیشرفته دسترسی خواهید داشت. اولین قدم برای رشد و پیشرفت همین‌جاست!",
    back: "/",
    isBackButtonGoHome: true,
  },
  "/register/verify": {
    image: registerVerifyImage,
    title: "تنها یک قدم تا دنیای یادگیری!",
    description:
      " فرصت رشد، پیشرفت و ساختن آینده‌ای بهتر همین‌جاست — همراه با ما، یک قدم جلوتر باشید!",
    back: "/register",
    isBackButtonGoHome: false,
  },
  "/register/details": {
    image: registerDetailsImage,
    title: "مرحله پایانی ثبت‌نام پیش روی شماست.",
    description: "همه‌چیز آماده است! حالا فقط کافیه اطلاعات تکمیلی‌ات رو وارد کنی تا حساب کاربری‌ات کامل بشه.",
    back:"/register/verify",
    isBackButtonGoHome: false,
  },
};

export const resetPasswordPanels = {
  "/forgot-password": {
    image: forgotPasswordImage,
    title: "فراموشی رمز عبور پایان راه نیست!",
    description: " با وارد کردن ایمیلتان، لینک تغییر رمز را دریافت می‌کنید و دوباره به دنیای یادگیری برمی‌گردید.",
    back:"/",
    isBackButtonGoHome: true,
  },
  "/reset-password/:resetValue":{
    image: resetPasswordImage,
    title: "قدم آخر برای بازگشت به مسیر یادگیری!",
    description: " با تعیین یک رمز عبور جدید، دوباره به حساب کاربری خود دسترسی خواهید داشت و می‌توانید بدون توقف به یادگیری ادامه دهید.",
    back:"/forgot-password",
    isBackButtonGoHome: false,
  }
};
