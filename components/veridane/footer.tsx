import { Logo } from "@/components/veridane/logo";

export function VdFooter() {
  return (
    <footer className="vd-foot">
      <div className="vd-wrap vd-foot-grid">
        <div>
          <Logo tone="light" />
          <p className="vd-foot-note">Learn with rigour. Live with purpose. Lead with heart.</p>
        </div>
        <div>
          <h4>Study</h4>
          <a href="/veridane#programmes">Programmes</a>
          <a href="/veridane#scholarships">Scholarships</a>
          <a href="/veridane#campus">Campus life</a>
        </div>
        <div>
          <h4>Join</h4>
          <a href="/veridane#admissions">How to apply</a>
          <a href="/veridane/apply">Apply online</a>
          <a href="/veridane/apply">Book a campus tour</a>
        </div>
        <div>
          <h4>Contact</h4>
          <span>admissions@veridane.example</span>
          <span>Monday to Saturday, 9:00 to 17:00</span>
        </div>
      </div>
      <p className="vd-foot-demo">
        Veridane University is a fictional institution created by BizBuzz as a website demonstration. Names, numbers,
        people and photographs are invented or AI generated.
      </p>
    </footer>
  );
}
