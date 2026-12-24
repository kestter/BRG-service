import { useLanguage } from '../hooks/useLanguage';

/** Month names come from the dictionaries because many browsers ship without Georgian dates. */
export default function PostDate({ date }) {
  const { t } = useLanguage();
  const [year, month, day] = date.split('-').map(Number);
  return (
    <time dateTime={date}>
      {day} {t.months[month - 1]} {year}
    </time>
  );
}
