import React from "react";

export default function Navbar() {
    const links = [
        { name: "Home", href: "/" },
        { name: "Home", href: "/home" },
        { name: "About Us", href: "/About" },
        { name: "Contact", href: "/Contact" },
        { name: "Login", href: "/Login" },
    ];
    
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold cursor-pointer">MyWebsite</div>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="hover:text-yellow-300 transition duration-300"
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
}



