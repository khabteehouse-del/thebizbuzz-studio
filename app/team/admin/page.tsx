import type { Metadata } from "next";
import Image from "next/image";
import { isTeamAdmin } from "@/lib/team-admin/auth";
import { Dashboard } from "./dashboard";
import { Login } from "./login";
import "../../academy/enroll/academy-form.css";
import "./admin.css";

export const metadata: Metadata = {
  title: "Talent admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function TeamAdminPage() {
  if (await isTeamAdmin()) {
    return (
      <div className="acx">
        <Dashboard />
      </div>
    );
  }
  return (
    <div className="acx">
      <main className="shell narrow">
        <header className="top">
          <Image src="/images/logo/logo.png" alt="BizBuzz" width={158} height={42} priority />
          <span className="tag">Talent admin</span>
        </header>
        <Login />
      </main>
    </div>
  );
}
