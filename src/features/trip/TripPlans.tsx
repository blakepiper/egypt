import { useState } from 'react';
import { href } from '../../app/routes';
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

const photos = {
  zamalek: {
    alt: 'Lights along the Zamalek waterfront reflected in the Nile at night',
    author: '© Vyacheslav Argenberg', license: 'BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AEgypt%2C_Night_Cairo_and_river_Nile%2C_Zamalek_city_lights.jpg',
    width: 1440, height: 960,
  },
  nile: {
    alt: 'Boats on the Nile with Cairo Tower on the opposite bank',
    author: 'Jorge Láscar', license: 'BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AThe_Nile_river_and_Zamalek_island_and_Cairo_Tower_behind_%2814797781314%29.jpg',
    width: 1440, height: 956,
  },
  giza: {
    alt: 'Panorama of the Great Sphinx and the Great Pyramid at Giza',
    author: 'kallerna', license: 'BY-SA 3.0',
    source: 'https://commons.wikimedia.org/wiki/File%3ASphinx_and_the_Great_Pyramid_of_Giza_panorama.jpg',
    width: 1440, height: 410,
  },
  museum: {
    alt: 'Statue of Ramesses II in the atrium of the Grand Egyptian Museum',
    author: 'Richard Mortel', license: 'BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File%3AGrand_Hall_%28Atrium%29.jpg',
    width: 825, height: 1100,
  },
};

function CairoPhoto({ name }: { name: keyof typeof photos }) {
  const photo = photos[name];
  const licensePath = photo.license.toLowerCase().replace(' ', '/');
  return (
    <figure className="cairo-photo">
      <img src={href(`/trip/${name}.webp`)} alt={photo.alt} width={photo.width} height={photo.height}
        loading={name === 'zamalek' ? 'eager' : 'lazy'} />
      <figcaption>
        <a href={photo.source}>{photo.author}</a> · <a href={`https://creativecommons.org/licenses/${licensePath}/`}>CC {photo.license}</a> · resized
      </figcaption>
    </figure>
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
            {day.panorama && <CairoPhoto name={day.panorama} />}
            <div className={day.photo ? 'cairo-illustrated' : undefined}>
              {day.photo && <CairoPhoto name={day.photo} />}
              <ul>{day.items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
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
