export default function StudyOrnament({ math = false }) {
  return (
    <span className="garuda-study-ornament" aria-hidden="true">
      {math ? '△' : 'Aa'}
    </span>
  );
}
