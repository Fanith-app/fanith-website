import type { Metadata } from "next";
import TermsConditionsContent from "./TermsConditionsContent";

export const metadata: Metadata = {
  title: "Terms & Conditions | Fanith – App Usage Terms",
  description:
    "Review Fanith’s Terms & Conditions to understand the rules, responsibilities, and guidelines for using our cricket fan community app, website, live fan rooms, and related services.",
  alternates: {
    canonical: "https://www.fanith.com/terms-conditions",
  },
};

export default function TermsConditionsPage() {
  return <TermsConditionsContent />;
}
