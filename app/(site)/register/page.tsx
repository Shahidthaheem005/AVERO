import type { Metadata } from "next";
import { RegisterForm } from "@/components/site/AuthForm";
import { AuthShell } from "@/components/site/AuthShell";

const description =
  "Create an AVERO account — design preview. Registration is not connected yet; no account is created and no credentials are sent or stored.";

export const metadata: Metadata = {
  title: "Create account · AVERO",
  description,
  robots: { index: false, follow: true },
  openGraph: {
    title: "Create account · AVERO",
    description,
    siteName: "AVERO",
    type: "website"
  }
};

export default function RegisterPage() {
  return (
    <AuthShell>
      <RegisterForm />
    </AuthShell>
  );
}
