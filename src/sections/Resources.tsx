import { Button, Card } from '../components';
import { resources } from '../data/portfolio';
import { palette } from '../palette';

const openLink = (url: string) =>
  window.open(url, '_blank', 'noopener,noreferrer');

export default function Resources() {
  return (
    <section id="resources" className="section">
      <h2>Resources</h2>
      <div className="grid">
        {resources.map(({ title, icon, summary, link }) => (
          <article key={title} className="project">
            <Card
              title={`${icon} ${title}`}
              content={summary}
              backgroundColor="transparent"
              textColor={palette.navy}
            />
            <div className="actions">
              <Button
                label="Open"
                backgroundColor={palette.saffron}
                textColor={palette.navy}
                onClick={() => openLink(link)}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}