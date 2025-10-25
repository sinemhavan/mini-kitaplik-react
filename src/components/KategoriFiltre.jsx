

function KategoriFiltre({ seciliKategori, setSeciliKategori, kategoriler }) {
  return (
    <select
      className="kategori-filtre"
      
      value={seciliKategori}
      
      onChange={(e) => setSeciliKategori(e.target.value)}
    >
      {/* */}
      {kategoriler.map((kat) => (
        <option key={kat.id} value={kat.id}>
          {kat.isim}
        </option>
      ))}
    </select>
  );
}
export default KategoriFiltre;