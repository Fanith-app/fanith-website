import type { Metadata } from "next";
import PrivacyPolicyContent from "./PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Fanith – Data Protection & Privacy",
  description:
    "Read Fanith’s Privacy Policy to understand how we collect, use, store, and protect your personal information when you use our cricket fan community app and website.",
  alternates: {
    canonical: "https://www.fanith.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
