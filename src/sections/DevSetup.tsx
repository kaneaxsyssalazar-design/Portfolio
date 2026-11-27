import { Card } from '../components';
import { devSetup } from '../data/portfolio';
import { palette } from '../palette';
import PillList from './PillList';

export default function DevSetup() {
  const { vscode, terminal, font } = devSetup;
  const fontFamily = `${font.name}, ${font.fallback}`;

  return (
    <section id="setup" className="section">
      <h2>Developer setup</h2>
      <div className="grid">
        <article className="project">
          <Card
            title="VS Code"
            content={`Theme: ${vscode.theme}. Font size ${vscode.fontSize}. Auto save on focus change.`}
            backgroundColor="transparent"
            textColor={palette.navy}
          />
          <PillList label="VS Code extensions" items={vscode.extensions} />
        </article>

        <article className="project">
          <Card
            title={`Terminal: ${terminal.name}`}
            content={terminal.notes}
            backgroundColor="transparent"
            textColor={palette.navy}
          />
        </article>

        <article className="project">
          <Card
            title={`Editor font: ${font.name}`}
            content="Fallbacks: Courier New, then any monospace font."
            backgroundColor="transparent"
            textColor={palette.navy}
          />
          <pre className="font-sample" style={{ fontFamily }}>
            {"const hello = 'world';"}
          </pre>
        </article>
      </div>
    </section>
  );
}