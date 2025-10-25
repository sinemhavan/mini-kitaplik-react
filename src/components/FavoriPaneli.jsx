
function FavoriPaneli({ favoriler, handleToggleFavori }) {
  return (
    <div className="favori-paneli">
      {/*  */}
      <h2>Favoriler ({favoriler.length})</h2>
      
      <ul>
        {/* */}
        {favoriler.map((kitap) => (
          <li key={kitap.id}>
            <span>{kitap.baslik}</span>
            {/**/}
            <button
              onClick={() => handleToggleFavori(kitap.id)}
              className="kaldir-butonu"
            >
              Kaldır
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FavoriPaneli;