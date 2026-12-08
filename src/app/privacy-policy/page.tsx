import { InfoPage, infoMetadata } from "@/components/info-page";

export const metadata = infoMetadata("privacy-policy");

export default function PrivacyPolicy() {
  return <InfoPage slug="privacy-policy" />;
}
