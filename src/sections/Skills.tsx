import { Text } from '../components';
import { skills } from '../data/portfolio';
import { palette } from '../palette';
import PillList from './PillList';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="bio">
        <Text
          text={skills.description}
          backgroundColor="transparent"
          textColor={palette.navy}
        />
      </div>
      <div className="skills-grid">
        <div>
          <h3>Languages and frameworks</h3>
          <PillList label="Languages and frameworks" items={skills.languages} />
        </div>
        <div>
          <h3>Tools and practices</h3>
          <PillList label="Tools and practices" items={skills.tools} />
        </div>
      </div>
    </section>
  );
}