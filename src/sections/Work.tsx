import { Button, Card, Text } from '../components';
import { projects } from '../data/portfolio';
import { palette } from '../palette';

const openLink = (url: string) =>
  window.open(url, '_blank', 'noopener,noreferrer');

export default function Work() {
  return (
    <section id="work" className="section">
      <h2>Work</h2>
      <div className="grid">
        {projects.map((project) => {
          const { title, description, image, link, repo, tech } = project;
          return (
            <article key={title} className="project">
              <Card
                title={title}
                content={description}
                imageSrc={image}
                backgroundColor="transparent"
                textColor={palette.navy}
              />
              <ul className="tech-list" aria-label={`${title} technologies`}>
                {tech.map((item) => (
                  <li key={item}>
                    <Text
                      text={item}
                      backgroundColor={palette.pill}
                      textColor={palette.navy}
                    />
                  </li>
                ))}
              </ul>
              <div className="actions">
                <Button
                  label="View project"
                  backgroundColor={palette.saffron}
                  textColor={palette.navy}
                  onClick={() => openLink(link)}
                />
                {repo && (
                  <Button
                    label="View code"
                    backgroundColor={palette.navy}
                    textColor={palette.white}
                    onClick={() => openLink(repo)}
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}