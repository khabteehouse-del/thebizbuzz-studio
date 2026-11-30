import Image from "next/image";
import Link from "next/link";

export default function LeadsLogin() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <Image
        src="/images/logo/logo.png"
        alt="BizBuzz"
        width={165}
        height={44}
        style={{ width: 165, height: 44 }}
        className="mb-10 shrink-0"
        priority
      />
      <p className="text-label uppercase tracking-[0.14em] text-accent-soft">
        Lead Finder
      </p>
      <h1 className="mt-3 font-display text-4xl leading-tight">
        Fresh local leads, every morning.
      </h1>
      <p className="mt-3 text-muted">
        Sign in to see today&apos;s scored leads and ready to send message drafts.
      </p>
      <form className="mt-8 space-y-4">
        <label className="block text-sm">
          <span className="text-muted">Email</span>
          <input
            type="email"
            placeholder="you@business.com"
            className="mt-1 w-full rounded border border-line bg-ink-raised px-3 py-3 outline-none focus:border-accent"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Password</span>
          <input
            type="password"
            placeholder="Password"
            className="mt-1 w-full rounded border border-line bg-ink-raised px-3 py-3 outline-none focus:border-accent"
          />
        </label>
        <Link
          href="/leads/dashboard"
          className="block rounded bg-accent px-4 py-3 text-center font-medium text-paper hover:bg-accent-soft"
        >
          Sign in
        </Link>
      </form>
      <p className="mt-6 text-xs text-muted">
        Design preview with sample data. Sign in is not active yet.
      </p>
    </main>
  );
}
