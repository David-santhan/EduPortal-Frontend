import './App.css';
import Login from './Components/Login';
import { Routes, BrowserRouter, Route } from 'react-router-dom';
import AdminHome from './Components/AdminHome';
import TeacherHome from './Components/TeacherHome';
import StudentHome from './Components/StudentHome';
import ProtectedRoute from "./Components/ProtectedRoute";
import { AuthProvider } from './Context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route
            path="/adminHome"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <AdminHome />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacherHome"
            element={
              <ProtectedRoute allowedRoles={["Teacher"]}>
                <TeacherHome />
              </ProtectedRoute>
            }
          />

          <Route
            path="/studentHome"
            element={
              <ProtectedRoute allowedRoles={["Student"]}>
                <StudentHome />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
