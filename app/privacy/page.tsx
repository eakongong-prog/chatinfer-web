import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal-page-layout";

export const metadata: Metadata = {
  title: "Privacy Policy - ChatInfer",
  description:
    "ChatInfer Privacy Policy — how we collect, use, and protect your data.",
  alternates: {
    canonical: "/privacy",
  },
};

const sections = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content:
      "We collect information you provide when you sign up for early access, contact us, or use our services. This may include your name, email address, company name, and usage data related to API requests. We also collect technical information such as IP address, browser type, and device information when you visit our website.",
  },
  {
    id: "how-we-use-information",
    title: "How We Use Information",
    content:
      "We use the information we collect to provide, maintain, and improve our services. This includes processing API requests, monitoring service performance, communicating with you about service updates, and responding to your inquiries. We may also use aggregated, anonymized data to analyze usage patterns and improve our platform.",
  },
  {
    id: "data-sharing",
    title: "Data Sharing and Disclosure",
    content:
      "We do not sell your personal information. We may share your information with third-party service providers who help us operate our platform (such as cloud infrastructure providers), but only to the extent necessary to provide our services. We may also disclose information if required by law or to protect our rights.",
  },
  {
    id: "data-security",
    title: "Data Security",
    content:
      "We implement industry-standard security measures to protect your data, including encryption in transit and at rest, access controls, and regular security reviews. However, no method of transmission or storage is 100% secure, and we cannot guarantee absolute security.",
  },
  {
    id: "data-retention",
    title: "Data Retention",
    content:
      "We retain your personal information for as long as your account is active or as needed to provide our services. We may retain certain data for legitimate business purposes or as required by law. You can request deletion of your data by contacting us.",
  },
  {
    id: "your-rights",
    title: "Your Rights",
    content:
      "Depending on your jurisdiction, you may have rights regarding your personal data, including the right to access, correct, delete, or port your data. You may also have the right to restrict or object to certain processing activities. To exercise these rights, please contact us.",
  },
  {
    id: "cookies",
    title: "Cookies",
    content:
      "We use essential cookies to operate our website and service. We may also use analytics cookies to understand how our website is used. You can control cookie preferences through your browser settings. Disabling certain cookies may affect the functionality of our website.",
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy on our website and updating the 'Last updated' date. Your continued use of our services after changes constitutes acceptance of the updated policy.",
  },
  {
    id: "contact",
    title: "Contact Us",
    content:
      "If you have questions about this Privacy Policy or our data practices, please contact us through our contact page or email us at privacy@chatinfer.com.",
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="May 1, 2026"
      sections={sections}
    />
  );
}
