import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#232f3e] text-white py-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex justify-center gap-10 mb-6 text-sm">
          <span className="cursor-pointer hover:underline">Conditions of Use</span>
          <span className="cursor-pointer hover:underline">Privacy Notice</span>
          <span className="cursor-pointer hover:underline">Interest-Based Ads</span>
        </div>
        <p className="text-gray-400">© {currentYear} Clone. Built by Raunak Sharma  🚀</p>
      </div>
    </footer>
  );
};

export default Footer;