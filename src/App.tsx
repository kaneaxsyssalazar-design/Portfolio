import './App.css';
import { Button, HeroImage, Text } from './components';
import { basicInfo, journey } from './data/portfolio';
import { palette } from './palette';
import Work from './sections/Work';
import Skills from './sections/Skills';
import Resources from './sections/Resources';
import DevSetup from './sections/DevSetup';

const openLink = (url: string) =>
  window.open(url, '_blank', 'noopener,noreferrer');

function App() {
  return (
    <>
      <nav className="nav" aria-label="Main">
        <span className="nav-name">{basicInfo.name}</span>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#resources">Resources</a></li>
          <li><a href="#setup">Dev setup</a></li>
        </ul>
      </nav>

      <main>
        <section id="about" className="section">
          <div className="hero">
            <HeroImage
              title={basicInfo.name}
              subtitle={basicInfo.tagline}
              imageUrl={basicInfo.heroImage}
              backgroundColor={palette.navy}
              textColor={palette.white}
            />
          </div>

          <div className="about-grid">
            <div>
              <div className="bio">
                <Text
                  text={basicInfo.bio}
                  backgroundColor="transparent"
                  textColor={palette.navy}
                />
              </div>
              <div className="actions">
                <Button
                  label="GitHub"
                  backgroundColor={palette.navy}
                  textColor={palette.white}
                  onClick={() => openLink(basicInfo.github)}
                />
                <Button
                  label="LinkedIn"
                  backgroundColor={palette.navy}
                  textColor={palette.white}
                  onClick={() => openLink(basicInfo.linkedin)}
                />
                <Button
                  label="Email me"
                  backgroundColor={palette.saffron}
                  textColor={palette.navy}
                  onClick={() => {
                    window.location.href = `mailto:${basicInfo.email}`;
                  }}
                />
              </div>
            </div>

            <aside className="ticket" aria-label="Career timeline">
              <h3>From the line to the stack</h3>
              <ol>
                {journey.map((step) => (
                  <li key={step.years}>
                    <span className="years">{step.years}</span>
                    <span>{step.what}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        <Work />
        <Skills />
        <Resources />
        <DevSetup />
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {basicInfo.name}</p>
      </footer>
    </>
  );
}

export default App;