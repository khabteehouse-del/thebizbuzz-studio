"use client";

import { useSyncExternalStore } from "react";
import { week } from "./data";

const none = () => () => {};
/* The cart runs on Austin time, wherever the visitor is. */
const austinDay = () => {
  const d = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "long" }).format(new Date());
  return week.findIndex((w) => w.day === d);
};

export function DcTonight() {
  const today = useSyncExternalStore(none, austinDay, () => -1);
  const now = today >= 0 ? week[today] : null;
  const order = [1, 2, 3, 4, 5, 6, 0];
  return (
    <section className="dc-tonight" id="tonight">
      <div className="dc-wrap dc-tonight-row">
        <div>
          <h2 className="dc-h">Follow the smoke.</h2>
          <p className="dc-now">
            {now ? (now.time === "Closed" ? "Today the grill is resting. Back tomorrow." : `Today: ${now.spot}, ${now.time}`) : "Austin, Texas"}
          </p>
        </div>
        <ul>
          {order.map((n) => (
            <li key={n} className={n === today ? "is-today" : ""}>
              <b>{week[n].day}</b>
              <span>{week[n].spot}</span>
              <em>{week[n].time}</em>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
