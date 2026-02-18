import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="text-center py-6">
        © {new Date().getFullYear()} PlayRight. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
