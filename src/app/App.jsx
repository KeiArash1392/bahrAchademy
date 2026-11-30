import { RouterProvider } from "react-router";
import router from "./router/router";
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position="top-center" rtl={true} autoClose={3000} />
    </>
  );
}

export default App;
