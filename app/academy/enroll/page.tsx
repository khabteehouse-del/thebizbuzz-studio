import type { Metadata } from "next";
import Image from "next/image";
import { EnrollForm } from "./enroll-form";
import "./academy-form.css";

export const metadata: Metadata = {
  title: "Reserve your place | AI Masterclass",
  robots: { index: false, follow: false },
};

export default function EnrollPage() {
  return (
    <div className="acx">
      <main className="shell">
        <header className="top">
          <Image src="/images/logo/logo.png" alt="BizBuzz" width={158} height={42} priority />
          <span className="tag">AI Academy</span>
        </header>
        <section className="intro">
          <p className="eyebrow">AI Masterclass &middot; classes start in January</p>
          <h1>Reserve your place in the AI Masterclass.</h1>
          <p className="lead">
            Tell us a little about yourself. Class dates and the full schedule will be announced shortly, and we will
            message you on WhatsApp with the details and how to confirm your seat.
          </p>
        </section>
        <EnrollForm />
        <footer className="foot">BizBuzz AI Academy &middot; thebizbuzz.studio/academy</footer>
      </main>
    </div>
  );
}
