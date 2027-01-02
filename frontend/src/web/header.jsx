import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const C = {
  peach: "#F4BAA3",
  cream: "#F4F0E2",
  lightBlue: "#A6C8E2",
  blue: "#619DC6",
  dark: "#263746",
  muted: "#657786",
};

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Me", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        .header-snow {
          position: absolute;
          top: -15px;
          color: #619DC6;
          opacity: 0.65;
          pointer-events: none;
          animation: headerSnowFall linear infinite;
        }

        .santa-logo {
          display: inline-block;
          transform-origin: center;
          animation: santaWave 2s ease-in-out infinite;
        }

        @keyframes headerSnowFall {
          from {
            transform: translateY(-15px) rotate(0deg);
          }
          to {
            transform: translateY(95px) rotate(180deg);
          }
        }

        @keyframes santaWave {
          0%, 100% {
            transform: translateY(0) rotate(-5deg);
          }
          50% {
            transform: translateY(-3px) rotate(5deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .header-snow,
          .santa-logo {
            animation: none;
          }
        }
      `}</style>

      <header className="fixed left-0 top-0 z-50 w-full overflow-hidden border-b border-[#263746]/10 bg-[#F4F0E2]/90 text-[#263746] shadow-sm backdrop-blur-2xl">
        {/* SUBTLE WINTER SNOW */}
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className="header-snow"
            style={{
              left: `${(i * 83) % 100}%`,
              animationDelay: `${(i % 6) * 0.7}s`,
              animationDuration: `${4 + (i % 4)}s`,
              fontSize: `${8 + (i % 5)}px`,
            }}
          >
            ❄
          </span>
        ))}

        <div className="relative mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* LOGO */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-3"
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl text-lg font-black shadow-sm transition duration-300 group-hover:-rotate-6 group-hover:scale-105"
              style={{ backgroundColor: C.peach }}
            >
              N.
            </div>

            <div>
              <span className="flex items-center gap-1 text-xl font-black tracking-tight">
                NEDA<span style={{ color: C.blue }}>.DEV</span>
                <span className="santa-logo text-base" aria-label="Santa">
                  🎅
                </span>
              </span>

              <span className="block text-[9px] font-bold uppercase tracking-[0.22em] text-[#657786]">
                Developer Portfolio
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-white text-[#619DC6] shadow-sm"
                      : "text-[#657786] hover:bg-white/70 hover:text-[#263746]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}

                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                        style={{ backgroundColor: C.blue }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP CONTACT BUTTON */}
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-[#263746] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md md:inline-flex"
            style={{ backgroundColor: C.peach }}
          >
            Let's Talk
            <ArrowUpRight size={17} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#263746]/10 bg-white text-[#263746] transition hover:bg-[#A6C8E2]/30 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="relative overflow-hidden border-t border-[#263746]/10 bg-[#F4F0E2] shadow-lg md:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 sm:px-8">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-5 py-4 text-sm font-bold transition ${
                        isActive
                          ? "bg-white text-[#619DC6] shadow-sm"
                          : "text-[#657786] hover:bg-white/70 hover:text-[#263746]"
                      }`
                    }
                  >
                    {link.name}
                    <ArrowUpRight size={16} />
                  </NavLink>
                ))}

                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl px-5 py-4 font-bold text-[#263746] shadow-sm transition hover:shadow-md"
                  style={{ backgroundColor: C.peach }}
                >
                  Let's Talk
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

export default Header;
