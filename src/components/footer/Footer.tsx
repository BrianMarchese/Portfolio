import type { ReactNode } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

interface SocialLink {
  href: string;
  icon: ReactNode;
  isExternal: boolean;
}

const socialLinks: SocialLink[] = [
  {
    href: "https://github.com/BrianMarchese",
    icon: <FaGithub className="w-4 h-4" />,
    isExternal: true,
  },
  {
    href: "https://www.linkedin.com/in/brian-uriel-marchese/",
    icon: <FaLinkedin className="w-4 h-4" />,
    isExternal: true,
  },
  {
    href: "mailto:brianmarchese@hotmail.com",
    icon: <FaEnvelope className="w-4 h-4" />,
    isExternal: false,
  },
];

const Footer = () => {

 return (
    <footer className="w-full mt-20 pb-8 px-4 text-white">
      <div className="max-w-3xl mx-auto h-px bg-gradient-to-r from-transparent via-[#0099ff]/60 to-transparent mb-8" />

      <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target={social.isExternal ? "_blank" : undefined}
              rel={social.isExternal ? "noopener noreferrer" : undefined}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 transition-all duration-300 hover:text-white hover:border-[#0099ff] hover:bg-[#0099ff]/15 hover:-translate-y-0.5"
            >
              <span className="text-[#0099ff]">{social.icon}</span>
            </a>
          ))}
        </div>

        <p className="text-sm text-gray-400 text-center">
          © {new Date().getFullYear()} Brian Uriel Marchese · Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;