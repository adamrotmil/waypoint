import { NavLink, Outlet } from "react-router";
import { Inbox, MessageSquare } from "lucide-react";
import styles from "./AppShell.module.css";

const NAV = [
  { to: "/", label: "Ask", icon: MessageSquare, end: true },
  { to: "/review", label: "Review queue", icon: Inbox, end: false },
];

export function AppShell() {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <p className={styles.brand}>Waypoint</p>
        <nav aria-label="Main">
          <ul className={styles.nav}>
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    isActive ? `${styles.link} ${styles.active}` : styles.link
                  }
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
