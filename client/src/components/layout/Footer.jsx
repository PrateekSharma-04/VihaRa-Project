import { Link } from "react-router-dom";
import logo from "../../assets/Images/vihara-main-logo.webp";
import { Instagram, Twitter, Facebook, Linkedin } from "lucide-react";
import ComingSoon from "../common/ComingSoon";
import { footerColumns, socialLinks } from "../../data/footerLinks";

const socialIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
};

const Footer = () => {
  return (
    <footer className="bg-[#F5F2EC] pt-16 pb-10">

      {/* TOP DIVIDER */}
      <div className="border-t border-gray-300 mb-16"></div>

      {/* FOOTER CONTENT */}
      <div className="w-full px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-32">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">

          {/* BRAND */}
          <div>
            <img
              src={logo}
              alt="Vihara Logo"
              width={400}
              height={217}
              loading="lazy"
              decoding="async"
              className="h-12 w-auto mb-6"
            />

            <p className="text-gray-600 leading-relaxed max-w-sm">
              Where India Unfolds. Discover lesser-known destinations with
              AI-powered guidance and sustainable travel practices.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-6">

              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                const iconClasses =
                  "w-10 h-10 flex items-center justify-center rounded-full bg-[#1F3D34] text-white";

                // Real account
                if (social.href) {
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`${iconClasses} hover:scale-105 transition`}
                    >
                      <Icon size={18} />
                    </a>
                  );
                }

                // Not available yet
                return (
                  <button
                    key={social.label}
                    type="button"
                    disabled
                    title="Coming soon"
                    aria-label={`${social.label} (coming soon)`}
                    className={`${iconClasses} opacity-60 cursor-not-allowed`}
                  >
                    <Icon size={18} />
                  </button>
                );
              })}

            </div>
          </div>

          {/* LINK COLUMNS */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="text-[#1F3D34] font-semibold mb-6 tracking-wide">
                {column.title}
              </h4>

              <ul className="space-y-4 text-gray-600">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className="hover:text-[#1F3D34]">
                        {link.label}
                      </Link>
                    ) : (
                      <ComingSoon>{link.label}</ComingSoon>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

      </div>

      {/* BOTTOM DIVIDER */}
      <div className="border-t border-gray-300 mt-16 pt-6">
        <div className="w-full px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-32 text-center text-gray-500 text-sm">
          © 2026 VihaRa. All rights reserved. Made with care for responsible tourism.
        </div>
      </div>

    </footer>
  );
};

export default Footer;