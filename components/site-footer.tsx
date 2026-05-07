import Link from "next/link";
import { siteConfig } from "@/lib/constants";

const footerLinks = {
  Product: [
    { label: "Product Overview", href: "/product" },
    { label: "Inference API", href: "/product/inference-api" },
    { label: "Chatbot Builder", href: "/product/chatbot-builder" },
    { label: "Knowledge Base", href: "/product/knowledge-base" },
    { label: "Model Gateway", href: "/product#model-gateway" },
  ],
  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="text-xl font-bold tracking-tight">
              {siteConfig.name}
            </Link>
            <p className="text-sm leading-relaxed text-gray-600">
              Build AI chat applications with reliable inference.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 transition-colors hover:text-gray-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t pt-8">
          <p className="text-sm text-gray-500">
            &copy; 2026 {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
