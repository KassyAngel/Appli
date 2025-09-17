import React, { useState } from "react";

export default function LegalMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        type="button"
        className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-green-600 text-sm font-medium text-white hover:bg-green-700"
      >
        Infos légales
      </button>

      {open && (
        <div className="absolute z-10 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
          <a
            href="/mentions-legales.html"
            target="_blank"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Mentions légales
          </a>
          <a
            href="/politique-confidentialite.html"
            target="_blank"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Politique de confidentialité
          </a>
        </div>
      )}
    </div>
  );
}
