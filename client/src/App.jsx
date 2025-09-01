import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CustomersPage from "./pages/CustomerPage";
import CustomerDetailPage from "./pages/CustomerDetailPage";
import CustomerNewPage from "./pages/CustomerNewPage";
import CustomerEditPage from "./pages/CustomerEditPage";
import "./App.css";

// Premium modern Swiss-style colors:
const COLORS = {
  nav: "bg-[#1A2340]", // deep blue
  accent: "text-[#FF934F]", // muted orange
  bg: "bg-[#F6F7F9]", // very light gray
  border: "border-[#E1E4EB]",
  navText: "text-white",
  navShadow: "shadow-lg",
};

function App() {
  return (
    <Router>
      <div className={`min-h-screen ${COLORS.bg} flex flex-col`}>
        {/* Navigation Bar */}
        <nav
          className={`${COLORS.nav} ${COLORS.navText} ${COLORS.navShadow} w-full sticky top-0 z-40`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between py-5">
            <Link
              to="/"
              className="flex items-center gap-2 hover:opacity-90 transition text-2xl font-extrabold tracking-tight"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 32 32">
                <rect x="2" y="2" width="8" height="8" rx="2" fill="#FF934F" />
                <rect x="12" y="2" width="8" height="8" rx="2" fill="white" />
                <rect x="22" y="2" width="8" height="8" rx="2" fill="#3F58A8" />
                <rect x="2" y="12" width="8" height="8" rx="2" fill="white" />
                <rect x="2" y="22" width="8" height="8" rx="2" fill="#FF934F" />
                <rect x="12" y="22" width="8" height="8" rx="2" fill="white" />
                <rect
                  x="22"
                  y="22"
                  width="8"
                  height="8"
                  rx="2"
                  fill="#3F58A8"
                />
              </svg>
              <span>CustomerManager</span>
            </Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 w-full py-4 md:py-8 px-2 mx-auto">
          <Routes>
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/customers/:id" element={<CustomerDetailPage />} />
            <Route path="/customers/new" element={<CustomerNewPage />} />
            <Route path="/customers/:id/edit" element={<CustomerEditPage />} />
            <Route path="/" element={<CustomersPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
