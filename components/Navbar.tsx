"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

const featuresDropdown = [
  { label: "Instant Answers", href: "/instant-answers" },
  { label: "Smart Coach", href: "#" },
  { label: "Daily Learning", href: "#" },
  { label: "Forms", href: "#" },
  { label: "Content", href: "#" },
  { label: "Learning Pathway", href: "/learning-pathway" },
  { label: "Content Authoring", href: "#" },
  { label: "AI Reports", href: "/ai-reports" },
];

function DropdownItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
      >
        {label}
        <svg
          className={`w-3.5 h-3.5 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
          {children}
        </div>
      )}
    </div>
  );
}

function NavButton({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
      {label}
      <svg
        className="w-3.5 h-3.5 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5">
          <span className="inline-flex items-center justify-center w-8 h-8 bg-[#6c5ce7] rounded-lg text-white font-bold text-lg">
            b
          </span>
          <span className="text-xl font-semibold text-[#101011] tracking-tight">
            sharp<span className="text-[#101011]">.ai</span>
          </span>
        </Link>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavButton label="About" />

          <DropdownItem label="Features">
            {featuresDropdown.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block px-4 py-2.5 text-sm text-gray-600 hover:text-[#6c5ce7] hover:bg-gray-50 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </DropdownItem>

          <NavButton label="Integrations" />
          <NavButton label="Resources" />
        </div>

        {/* Right side */}
        <div className="flex items-center gap-5">
          <Link
            href="https://converse.bsharpcorp.com/celebrate/signin"
            className="hidden sm:inline-flex text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Login
          </Link>
          <Link
            href="https://bsharpcorp.com/contact-sales"
            className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-[#6c5ce7] to-[#a855f7] hover:from-[#5b4bd6] hover:to-[#9745e6] transition-all shadow-md shadow-purple-200"
          >
            Request a demo
          </Link>
        </div>
      </div>
    </nav>
  );
}
