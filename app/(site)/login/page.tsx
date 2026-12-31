import type { Metadata } from "next";
import { LoginForm } from "@/components/site/AuthForm";
import { AuthShell } from "@/components/site/AuthShell";

const description =
  "AVERO log in — design preview. Authentication is not connected yet; no credentials are sent or stored.";

export const metadata: Metadata = {
  title: "Log in · AVERO",
  description,
  robots: { index: false, follow: true },
  openGraph: {
    title: "Log in · AVERO",
    description,
    siteName: "AVERO",
    type: "website"
  }
};

export default function LoginPage() {
  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  );
}
