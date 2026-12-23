import { Link } from '../../app/state';
import { href } from '../../app/routes';
import { faqIntro, faqTopics, flightImages, importantLinks } from './faq';

export function TripFaq() {
  return (
    <div className="page trip trip-faq">
      <header className="trip-itinerary-header">
        <div>
          <p className="trip-kicker">Egypt · January 2027</p>
          <h1>FAQ &amp; Important Links</h1>
          <p>{faqIntro}</p>
        </div>
      </header>
      <section className="trip-window trip-faq__topic">
        <div className="trip-titlebar"><h2>Important links</h2></div>
        <ul className="trip-links">
          {importantLinks.map(link => <li key={link.path}><Link to={link.path}>{link.label}</Link></li>)}
        </ul>
      </section>
      <div className="trip-faq__grid">
        {faqTopics.map((topic) => (
          <section className="trip-window trip-faq__topic" key={topic.id} id={topic.id} tabIndex={-1}>
            <div className="trip-titlebar"><h2>{topic.title}</h2></div>
            {topic.answers.map((answer) => (
              <details key={answer.question}>
                <summary>{answer.question}</summary>
                {answer.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {answer.screenshots && flightImages.map(image => (
                  <figure className="flight-image" key={image.path}>
                    <figcaption>{image.caption}</figcaption>
                    <a href={href(image.path)}><img loading="lazy" src={href(image.path)} alt={`Open original Air Cairo screenshot: ${image.caption}`} /></a>
                  </figure>
                ))}
                {answer.links && <ul>{answer.links.map((link) => <li key={link.path}><Link to={link.path}>{link.label}</Link></li>)}</ul>}
              </details>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
