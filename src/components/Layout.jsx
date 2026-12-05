import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Visão geral", icon: "▦", end: true },
  { to: "/reservas", label: "Vagas cadastradas", icon: "▤" },
  { to: "/disponiveis", label: "Vagas disponíveis", icon: "▣" }
];

export default function Layout({ children }) {
  return (
    <>
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">P</span>
          <span>Vaga<span className="brand-light">Certa</span></span>
          <span className="version">2.0</span>
        </NavLink>
        <nav className="main-nav" aria-label="Navegação principal">
          {links.map(link => (
            <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <span className="nav-icon">{link.icon}</span>{link.label}
            </NavLink>
          ))}
          <NavLink to="/cadastro" className="button primary nav-cta">+ Nova reserva</NavLink>
        </nav>
      </header>
      <main className="container">{children}</main>
      <footer className="footer">VagaCerta <span>•</span> Projeto acadêmico de Desenvolvimento com React</footer>
    </>
  );
}
