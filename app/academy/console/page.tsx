import type { Metadata } from "next";
import Image from "next/image";
import { isAdmin } from "@/lib/academy/auth";
import { AdminConsole } from "./console";
import { Login } from "./login";
import "../enroll/academy-form.css";

export const metadata: Metadata = {
  title: "Academy console",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ConsolePage() {
  if (await isAdmin()) {
    return (
      <div className="acx">
        <AdminConsole />
      </div>
    );
  }
  return (
    <div className="acx">
      <main className="shell narrow">
        <header className="top">
          <Image src="/images/logo/logo.png" alt="BizBuzz" width={158} height={42} priority />
          <span className="tag">AI Academy</span>
        </header>
        <Login />
      </main>
    </div>
  );
}
