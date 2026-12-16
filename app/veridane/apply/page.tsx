import type { Metadata } from "next";
import { ApplyForm } from "@/components/veridane/apply-form";
import { steps } from "@/components/veridane/data";

export const metadata: Metadata = { title: "Apply" };

export default function ApplyPage() {
  return (
    <div className="vd-apply">
      <div className="vd-wrap vd-apply-grid">
        <div className="vd-apply-side">
          <p className="vd-kicker">Admissions</p>
          <h1>Start your application</h1>
          <p>
            It takes about five minutes. Spring intake closes on 28 February and autumn intake closes on 30 June.
          </p>
          <ol className="vd-apply-steps">
            {steps.map((s) => (
              <li key={s.n}>
                <b>{s.n}</b>
                <span>
                  <strong>{s.t}</strong>
                  {s.d}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <ApplyForm />
      </div>
    </div>
  );
}
