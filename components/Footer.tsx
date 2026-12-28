"use client";

import { motion } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Dock, DockIcon } from "@/components/ui/dock";
import WhatsAppIcon from "@/src/components/icons/WhatsAppIcon";
import type { LucideIcon } from "lucide-react";
import {
  Github,
  Linkedin,
  Facebook,
  Mail,
  Instagram,
} from "lucide-react";

const WHATSAPP_PRESET_MESSAGE = encodeURIComponent(
  "Hi Zaid, I found your portfolio and would like to discuss a project."
);
const WHATSAPP_CHAT_URL = `https://wa.me/923027924491?text=${WHATSAPP_PRESET_MESSAGE}`;

type FooterSocial =
  | { kind: "lucide"; icon: LucideIcon; href: string; label: string }
  | { kind: "whatsapp"; href: string; label: string };

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname();

  const socialLinks: FooterSocial[] = [
    {
      kind: "lucide",
      icon: Linkedin,
      href: "https://www.linkedin.com/in/zaid-rafiq-a6132128a/",
      label: "LinkedIn",
    },
    {
      kind: "lucide",
      icon: Github,
      href: "https://github.com/zaidrafiq01",
      label: "GitHub",
    },
    {
      kind: "lucide",
      icon: Facebook,
      href: "https://www.facebook.com/zaid.rafiq.568",
      label: "Facebook",
    },
    {
      kind: "lucide",
      icon: Instagram,
      href: "https://www.instagram.com/zaidi789",
      label: "Instagram",
    },
    {
      kind: "lucide",
      icon: Mail,
      href: "mailto:zaid.rafiq.dev@gmail.com",
      label: "Email",
    },
    {
      kind: "whatsapp",
      href: WHATSAPP_CHAT_URL,
      label: "WhatsApp",
    },
  ];

  const quickLinks = [
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <footer className="relative py-14 px-4 lg:px-8 mt-12 border-t border-border/50 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 tech-grid opacity-5" />
      <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />

      <div className="w-full max-w-[1600px] mx-auto relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-2"
          >
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-3 mb-6 cursor-pointer hover:opacity-80 transition-opacity text-left"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/headshot.jpg"
                  alt="Zaid Rafiq Logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-xl">Zaid Rafiq</h3>
                <p className="text-sm text-muted-foreground">
                  Senior React Native &amp; Full Stack Mobile Developer
                </p>
              </div>
            </button>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Passionate about creating innovative digital solutions that bridge
              the gap between cutting-edge technology and real-world problems.
              Let's build the future together.
            </p>

            <Dock
              direction="middle"
              iconSize={40}
              iconMagnification={60}
              className="mt-0 mx-0"
            >
              {socialLinks.map((social) => (
                <DockIcon key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex items-center justify-center w-full h-full"
                  >
                    {social.kind === "whatsapp" ? (
                      <WhatsAppIcon className="w-5 h-5" />
                    ) : (
                      <social.icon className="w-5 h-5" />
                    )}
                  </a>
                </DockIcon>
              ))}
            </Dock>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
          >
            <h4 className="font-semibold mb-6 text-primary">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      // Check if we're on the home page
                      const isHomePage = pathname === "/";
                      const sectionId = link.href.slice(2); // Remove /#
                      const element = document.querySelector(`#${sectionId}`);

                      if (element && isHomePage) {
                        // If element exists and we're on home page, scroll to it
                        element.scrollIntoView({ behavior: "smooth" });
                      } else {
                        // Navigate to home page with hash using router
                        router.push(link.href);
                      }
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2 group text-left w-full"
                  >
                    <div className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.18, duration: 0.4, ease: "easeOut" }}
          >
            <h4 className="font-semibold mb-6 text-primary">Get in Touch</h4>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <a
                  href="mailto:zaid.rafiq.dev@gmail.com"
                  className="text-sm hover:text-primary transition-colors"
                >
                  zaid.rafiq.dev@gmail.com
                </a>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Location</p>
                <p className="text-sm">156 Block M, Johar Town, Lahore, Pakistan</p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm">
                <a
                  href="https://www.linkedin.com/in/zaid-rafiq-a6132128a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
                <span className="text-border" aria-hidden="true">·</span>
                <a
                  href="https://github.com/zaidrafiq01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  GitHub
                </a>
                <span className="text-border" aria-hidden="true">·</span>
                <a
                  href="https://www.facebook.com/zaid.rafiq.568"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Facebook
                </a>
                <span className="text-border" aria-hidden="true">·</span>
                <a
                  href="https://www.instagram.com/zaidi789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Instagram
                </a>
              </div>
              <div>
                <Badge variant="secondary" className="glass">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse" />
                  Available for hire
                </Badge>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ delay: 0.25, duration: 0.4, ease: "easeOut" }}
          className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Copyright © 2026. All rights reserved by Zaid Rafiq.</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
