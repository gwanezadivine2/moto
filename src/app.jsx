import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/appRoutes";
import AuthProvider from "./context/authcontext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;