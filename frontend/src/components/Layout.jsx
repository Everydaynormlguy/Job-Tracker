import { BriefcaseBusiness, ChartPie, Files, LayoutDashboard, LogOut, Menu, Timer } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Button } from "./ui/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { cn } from "../lib/utils.js";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/board", label: "Job Board", icon: BriefcaseBusiness },
  { to: "/analytics", label: "Analytics", icon: ChartPie },
  { to: "/resumes", label: "Resumes", icon: Files },
  { to: "/reminders", label: "Reminders", icon: Timer }
];

const SidebarContent = ({ onNavigate }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase text-teal-200">Trackwise</p>
        <h1 className="mt-1 text-2xl font-bold">Job Search OS</h1>
      </div>

      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition",
                  isActive ? "bg-teal-300 text-black" : "text-white/70 hover:bg-white/10 hover:text-white"
                )
              }
            >
              <Icon size={18} />
              {link.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto rounded-lg border border-white/12 bg-black/20 p-3">
        <p className="text-sm font-semibold">{user?.name || "Job seeker"}</p>
        <p className="break-all text-xs text-white/50">{user?.email}</p>
        <Button
          variant="secondary"
          className="mt-3 w-full"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          <LogOut size={16} />
          Log out
        </Button>
      </div>
    </div>
  );
};

export const Layout = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-black/35 p-6 backdrop-blur-2xl lg:block">
        <SidebarContent />
      </aside>

      {menuOpen ? (
        <div className="fixed inset-0 z-40 bg-black/70 p-4 lg:hidden">
          <div className="glass-panel h-full rounded-lg p-5">
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      ) : null}

      <main className="lg:pl-72">
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between border-b border-white/10 bg-black/45 px-4 backdrop-blur-xl lg:px-8">
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/10 lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="text-sm text-white/55">Applications, follow-ups, resumes, outcomes.</p>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
