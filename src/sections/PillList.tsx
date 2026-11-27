import { Text } from '../components';
import { palette } from '../palette';

interface PillListProps {
  label: string;
  items: string[];
}

export default function PillList({ label, items }: PillListProps) {
  return (
    <ul className="tech-list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Text
            text={item}
            backgroundColor={palette.pill}
            textColor={palette.navy}
          />
        </li>
      ))}
    </ul>
  );
}