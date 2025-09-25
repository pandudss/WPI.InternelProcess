import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/Header";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import IntakeQueue from "./components/IntakeQueue";
import ClaimDetailsResizable from "./components/ClaimDetailsResizable";
import Sorting from "./components/Sorting";
import Assignment from "./components/Assignment";
import Communication from "./components/Communication";
import Support from "./components/Support";
import Reports from "./components/Reports";
import Footer from "./components/Footer";
import ConversationPage from "./components/ConversationPage";
import { NotificationProvider } from "./components/NotificationContext";
import { ProfilePage } from "./components/ProfilePage";
import FinanceDashboard from "./components/FinanceDashboard";
import BillingClaimsPage from "./components/BillingClaimsPage";
import GenerateInvoicePage from "./components/GenerateInvoicePage";
import InvoiceListPage from "./components/InvoiceListPage";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [currentRole, setCurrentRole] = useState(
    "Billing specialist",
  );
  const [theme, setTheme] = useState("default");

  useEffect(() => {
    const savedTheme =
      localStorage.getItem("theme") || "default";
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (newTheme: string) => {
    const root = document.documentElement;

    document.body.classList.add("blue");
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  };

  const handleLogin = (username: string) => {
    setIsAuthenticated(true);
    setCurrentUser(username);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser("");
    setCurrentRole("Technician");
  };

  const handleRoleChange = (newRole: string) => {
    setCurrentRole(newRole);
  };

  if (!isAuthenticated) {
    return (
      <Login
        onLogin={handleLogin}
        theme={theme}
        onThemeChange={handleThemeChange}
      />
    );
  }

  return (
    <Router>
      <NotificationProvider>
        <div className="min-h-screen flex flex-col blue-gradient-bg">
          <Header
            currentUser={currentUser}
            currentRole={currentRole}
            onLogout={handleLogout}
            onRoleChange={handleRoleChange}
            theme={theme}
            onThemeChange={handleThemeChange}
          />
          <main className="w-full mx-0 py-4 px-4">
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
              />
              <Route
                path="/dashboard"
                element={
                  <Dashboard
                    currentUser={currentUser}
                    currentRole={currentRole}
                  />
                }
              />
              <Route
                path="/intake-queue"
                element={
                  <IntakeQueue
                    currentRole={currentRole}
                    currentUser={currentUser}
                  />
                }
              />
              <Route
                path="/claims/:claimId"
                element={
                  <ClaimDetailsResizable
                    currentRole={currentRole}
                    currentUser={currentUser}
                  />
                }
              />

              <Route path="/sorting" element={<Sorting />} />
              <Route
                path="/assignment"
                element={<Assignment />}
              />
              <Route
                path="/communication"
                element={<Communication />}
              />
              <Route path="/support" element={<Support />} />
              <Route
                path="/supports/:ticketId"
                element={<Support />}
              />
              <Route path="/reports" element={<Reports />} />
              <Route
                path="*"
                element={<Navigate to="/dashboard" replace />}
              />
              <Route
                path="/conversations"
                element={<ConversationPage />}
              />
              <Route
                path="/profile"
                element={<ProfilePage username={currentUser} />}
              />
              <Route
                path="/finance-dashboard"
                element={
                  <FinanceDashboard currentUser={currentUser} />
                }
              />
              <Route
                path="/billing-claims"
                element={<BillingClaimsPage />}
              />
              <Route
                path="/generate-invoice"
                element={<GenerateInvoicePage />}
              />
              <Route
                path="/invoices"
                element={<InvoiceListPage />}
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </NotificationProvider>
    </Router>
  );
}