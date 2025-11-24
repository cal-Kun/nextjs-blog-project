import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-6 text-center border-t border-gray-800 mt-auto">
      <div className="flex justify-center space-x-6 mb-3 text-lg sm:text-xl">
        <a
          href="https://twitter.com/username"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter"
        >
          <FaTwitter className="hover:text-white transition-colors" />
        </a>
        <a
          href="https://facebook.com/username"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebookF className="hover:text-white transition-colors" />
        </a>
        <a
          href="https://instagram.com/username"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram className="hover:text-white transition-colors" />
        </a>
      </div>

      <p className="text-sm sm:text-base">
        &copy; {new Date().getFullYear()} MaiKu. All rights reserved.
      </p>
    </footer>
  );
}
