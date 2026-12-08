import { InfoPage, infoMetadata } from "@/components/info-page";

export const metadata = infoMetadata("app-privacy-policy");

export default function AppPrivacyPolicy() {
  return <InfoPage slug="app-privacy-policy" />;
}
