"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

type NavbarProps = {
  scrollToConcept: () => void;
  scrollToEquipe: () => void;
  scrollToLancement: () => void;
};

export default function Navbar({
  scrollToConcept,
  scrollToEquipe,
  scrollToLancement,
}: NavbarProps) {
  const [onHero, setOnHero] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sentinels = document.querySelectorAll<HTMLElement>(
      "[data-navbar-sentinel]"
    );

    if (sentinels.length === 0) {
      setOnHero(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((entry) => entry.isIntersecting);
        setOnHero(anyVisible);
      },
      { root: null, threshold: 0 }
    );

    sentinels.forEach((sentinel) => observer.observe(sentinel));
    return () => observer.disconnect();
  }, []);

  const menuItems = [
    { label: "Concept", scrollTo: scrollToConcept },
    { label: "Lancement", scrollTo: scrollToLancement },
    { label: "Équipe", scrollTo: scrollToEquipe },
    {
      label: "Travailler avec nous",
      scrollTo: () => {
        window.open(
          "https://julessanglier.notion.site/27dc2ea8f45d80b492d8e295b339c927?pvs=105",
          "_blank"
        );
      },
    },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 backdrop-blur-sm border-b border-gray-100 transition-colors duration-300 ${
        onHero ? "bg-transparent" : "bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <Image
          src="/logo.svg"
          alt="Good Book Logo"
          width={150}
          height={50}
          className="cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        />

        {/* Desktop menu */}
        <div className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={item.scrollTo}
              className={`transition-colors font-light ${
                onHero
                  ? "text-white hover:text-gray-200"
                  : "text-gray-900 hover:text-gray-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X
              className={`w-6 h-6 ${onHero ? "text-white" : "text-gray-900"}`}
            />
          ) : (
            <Menu
              className={`w-6 h-6 ${onHero ? "text-white" : "text-gray-900"}`}
            />
          )}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 absolute top-full left-0 w-full shadow-lg flex flex-col items-center py-4 space-y-4 z-40">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                item.scrollTo();
                setMenuOpen(false);
              }}
              className="text-gray-900 hover:text-gray-600 font-light text-lg transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
