export default function GarudaBrand() {
  return (
    <div className="garuda-brand">
      <img src={`${import.meta.env.BASE_URL}garuda/logo-garuda.png`} alt="Garuda" width="46" height="32" />
      <div><strong>GrammarQuest</strong><small>Ruang Belajar Garuda</small></div>
    </div>
  );
}
