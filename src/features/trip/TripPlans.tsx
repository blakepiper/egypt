import { useState } from 'react';
import { Link } from '../../app/state';
import { cairoDays, packingGroups } from './plans';
import './plans.css';

function PlanHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="trip-itinerary-header">
      <div>
        <p className="trip-kicker">Egypt · January 2027</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <button className="archive-button" type="button" onClick={() => window.print()}>Print {title.toLowerCase()}</button>
    </header>
  );
}

export function Cairo() {
  return (
    <div className="page trip">
      <PlanHeader title="Cairo Itinerary" intro="Before and after the cruise · All times are local. Find addresses and check-in instructions in the group chat." />
      {cairoDays.map((day, index) => (
        <div className="cairo-day" key={day.title}>
          {index === 3 && <Link className="trip-textlink" to="/itinerary/">January 11–15 · Cruise itinerary from Luxor to Aswan →</Link>}
          <section className="trip-window trip-faq__topic">
            <div className="trip-titlebar"><h2>{day.title}</h2></div>
            <ul>{day.items.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>
      ))}
    </div>
  );
}

const storageKey = 'egypt-2027-packing';
const items = packingGroups.flatMap(group => group.items);

function readPacked() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return new Set(items.filter(item => Array.isArray(saved) && saved.includes(item)));
  } catch {
    return new Set<string>();
  }
}

export function Packing() {
  const [packed, setPacked] = useState(readPacked);
  const [temporary, setTemporary] = useState(false);

  function toggle(item: string) {
    const next = new Set(packed);
    if (next.has(item)) next.delete(item);
    else next.add(item);
    setPacked(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...next]));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }

  return (
    <div className="page trip">
      <PlanHeader title="Packing List" intro="Aim for a carry-on if you can. Inexpensive laundry is available on the boat. For shared items, check them off once someone has them covered." />
      <div className="packing-progress" role="status">
        <strong>{packed.size} of {items.length} checked</strong>
        <progress aria-label="Packing progress" value={packed.size} max={items.length} />
        <span>{temporary ? 'Storage unavailable. Checks last until you leave this page.' : 'Checks stay in this browser.'}</span>
      </div>
      <div className="trip-faq__grid">
        {packingGroups.map(group => (
          <section className="trip-window trip-faq__topic packing-group" key={group.title}>
            <div className="trip-titlebar"><h2>{group.title}</h2></div>
            {group.items.map(item => (
              <label key={item}>
                <input type="checkbox" checked={packed.has(item)} onChange={() => toggle(item)} />
                <span>{item}</span>
              </label>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
