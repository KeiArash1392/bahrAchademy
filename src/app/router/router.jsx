import { createBrowserRouter } from "react-router";
import AuthFlow from "../../features/auth/components/authLayout/AuthFlow.jsx";
import {
  loginPanels,
  registerPanels,
  resetPasswordPanels,
} from "../../features/auth/panelData.js";
import LoginStep from "../../features/auth/pages/LoginStep.jsx";
import LoginVerifyStep from "../../features/auth/pages/LoginVerifyStep.jsx";
import RegisterEmailStep from "../../features/auth/pages/RegisterEmailStep.jsx";
import RegisterVerifyStep from "../../features/auth/pages/RegisterVerifyStep.jsx";
import RegisterDetailsStep from "../../features/auth/pages/RegisterDetailsStep.jsx";
import ForgotPasswordStep from "../../features/auth/pages/ForgotPasswordStep.jsx";
import ResetPasswordStep from "../../features/auth/pages/ResetPasswordStep.jsx";
import MainLayout from "../../layouts/MainLayout.jsx";
import Home from "../../pages/Home.jsx";
import Courses from "../../pages/Courses.jsx";
import News from "../../pages/News.jsx";
import CourseDetails from "../../pages/CourseDetails.jsx";
import NewsDetail from "../../pages/NewsDetail.jsx";
import Teachers from "../../pages/Teachers.jsx";
import TeacherDetail from "../../pages/TeacherDetail.jsx";
import ContactUs from "../../pages/ContactUs.jsx";
import UserPanelLayout from "../../layouts/UserPanelLayout.jsx";
import MainDashboard from "../../features/userPanel/pages/MainDashboard.jsx";
import UserDetailLayout from "../../features/userPanel/layouts/UserDetailLayout.jsx";
import UserMainInformation from "../../features/userPanel/pages/UserMainInformation.jsx";
import UserLocation from "../../features/userPanel/pages/UserLocation.jsx";
import UserSocialMedia from "../../features/userPanel/pages/UserSocialMedia.jsx";
import UserPanelFilterLayout from "../../features/userPanel/layouts/userPanelFilterLayout/UserPanelFilterLayout.jsx";
import MyCourses from "../../features/userPanel/pages/MyCourses.jsx";
import MyReserveCourses from "../../features/userPanel/pages/MyReserveCourses.jsx";
import PaymentVerify from "../../shared/components/paymentVerify/PaymentVerify.jsx";
import MyPayments from "../../features/userPanel/pages/MyPayments.jsx";
import MyCommentsInCourse from "../../features/userPanel/pages/MyCommentsInCourse.jsx";
import MyCommentsInNews from "../../features/userPanel/pages/MyCommentsInNews.jsx";
import SecuritySettings from "../../features/userPanel/pages/SecuritySettings.jsx";

const router = createBrowserRouter([
  { path: "/paymentVerify", element: <PaymentVerify /> },
  {
    path: "/login",
    element: <AuthFlow panelData={loginPanels} />,
    children: [
      { index: true, element: <LoginStep /> },
      { path: "verify", element: <LoginVerifyStep /> },
    ],
  },
  {
    path: "/register",
    element: <AuthFlow panelData={registerPanels} isTheFormRight={false} />,
    children: [
      { index: true, element: <RegisterEmailStep /> },
      { path: "verify", element: <RegisterVerifyStep /> },
      { path: "details", element: <RegisterDetailsStep /> },
    ],
  },
  {
    element: <AuthFlow panelData={resetPasswordPanels} />,
    children: [
      { path: "/forgot-password", element: <ForgotPasswordStep /> },
      {
        path: "/reset-password/:gmail/:resetValue",
        element: <ResetPasswordStep />,
      },
    ],
  },

  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/courses", element: <Courses /> },
      { path: "/news", element: <News /> },
      { path: "/course/:id", element: <CourseDetails /> },
      { path: "/news/:id", element: <NewsDetail /> },
      { path: "/teachers", element: <Teachers /> },
      { path: "/teachers/:id", element: <TeacherDetail /> },
      { path: "contact-us", element: <ContactUs /> },
    ],
  },

  {
    element: <UserPanelLayout />,
    children: [
      { path: "dashboard", element: <MainDashboard /> },
      { path: "securitySettings", element: <SecuritySettings /> },
      {
        path: "userDetails",
        element: <UserDetailLayout />,
        children: [
          { index: true, element: <UserMainInformation /> },
          { path: "location", element: <UserLocation /> },
          { path: "socialMedia", element: <UserSocialMedia /> },
        ],
      },
      {
        element: <UserPanelFilterLayout />,
        children: [
          { path: "myCourses", element: <MyCourses /> },
          { path: "myReserveCourses", element: <MyReserveCourses /> },
          { path: "myPayments", element: <MyPayments /> },
          { path: "myCourseComments", element: <MyCommentsInCourse /> },
          { path: "myNewsComments", element: <MyCommentsInNews /> },

        ],
      },
    ],
  },
]);

export default router;
