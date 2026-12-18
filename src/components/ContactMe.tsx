import { motion } from "framer-motion";
import { Facebook, Github, Instagram, Linkedin, Mail, Radio } from "lucide-react";
import { useReducedMotion } from "../lib/useReducedMotion";

const WhatsAppIcon = ({
  size = 22,
  className = "",
}: {
  size?: number;
  className?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/abhirup-glich",
    label: "GitHub",
    handle: "@abhirup-glich",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/abhirup-sarkar-2b746939b",
    label: "LinkedIn",
    handle: "Abhirup Sarkar",
  },
  {
    icon: WhatsAppIcon,
    href: "https://wa.me/918017007352",
    label: "WhatsApp",
    handle: "+91 8017007352",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/itz_abhirupsarkar",
    label: "Instagram",
    handle: "@itz_abhirupsarkar",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/abhirup.sarkar.581187",
    label: "Facebook",
    handle: "Abhirup Sarkar",
  },
];

export default function ContactMe() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="py-20 md:py-28 px-4 sm:px-8 lg:px-16 relative overflow-hidden bg-[#0A100E]/75 border-t border-[#00FF88]/10 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="cyber-glass-strong rounded-3xl p-7 sm:p-12 md:p-14 relative overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
        >
          {/* Ambient green glow */}
          <div
            className="absolute -top-32 -right-32 w-80 h-80 bg-[#00FF88]/[0.06] rounded-full blur-[90px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 text-center space-y-10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00FF88]/10 border border-[#00FF88]/30 font-mono text-[10px] uppercase tracking-[0.22em] text-[#00FF88]">
                <Radio size={12} className="animate-pulse" />
                <span>COMM LINK // READY</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#E6F4EC]">
                06 // ESTABLISH CONNECTION
              </h2>

              <p className="text-[#82918A] text-sm sm:text-base max-w-xl mx-auto">
                Open to cybersecurity collaborations, web development projects, and
                technical discussions.
              </p>
            </div>

            {/* Social / Communication Nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="button"
                  className="group rounded-2xl cyber-glass p-4 flex flex-col items-center gap-2.5 hover:border-[#00FF88]/55 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,255,136,0.14)] transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/25 flex items-center justify-center text-[#00FF88] group-hover:bg-[#00FF88] group-hover:text-[#050807] transition-colors">
                    <social.icon size={20} />
                  </div>
                  <div className="text-center">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E6F4EC] group-hover:text-[#00FF88] transition-colors">
                      {social.label}
                    </span>
                    <span className="block font-mono text-[9px] text-[#82918A] truncate max-w-[120px]">
                      {social.handle}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Direct Email Channel */}
            <div className="pt-8 border-t border-[#00FF88]/15 flex flex-col items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#82918A]">
                DIRECT ENCRYPTED DISPATCH
              </span>
              <a
                href="mailto:abhirupsarkar8017@gmail.com"
                data-cursor="button"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-[#00FF88] text-[#050807] font-mono text-xs sm:text-sm font-bold tracking-wider hover:bg-[#A4FFCB] hover:shadow-[0_0_28px_rgba(0,255,136,0.3)] transition-all break-all sm:break-normal"
              >
                <Mail size={17} className="shrink-0" />
                <span>abhirupsarkar8017@gmail.com</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
