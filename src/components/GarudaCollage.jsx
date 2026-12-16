export default function GarudaCollage() {
  return (
    <figure className="garuda-collage">
      <div className="garuda-photo-frame">
        <img src={`${import.meta.env.BASE_URL}garuda/kolase-belajar.webp`}
          alt="Kolase kegiatan belajar: menulis di kelas, memilih buku di perpustakaan, dan menyiapkan alat tulis"
          width="1536" height="1024" fetchPriority="high" />
      </div>
      <figcaption>Ilustrasi kegiatan belajar</figcaption>
    </figure>
  );
}
