
function KitapKarti({
  id,
  baslik,
  yazar,
  kategori, 
  favorideMi,
  handleToggleFavori,
}) {
  return (
    <div className="kitap-karti">
      <div>
        {/**/}
        <h3>{baslik}</h3>
        <p>{yazar} - {kategori}</p> 
      </div>
      
      {/* */}
      <button
        onClick={() => handleToggleFavori(id)}
        className={`favori-butonu ${favorideMi ? 'favoride' : ''}`}
      >
        {favorideMi ? '★ Favoriden Çıkar' : '☆ Favori Ekle'}
      </button>
    </div>
  );
}

export default KitapKarti;