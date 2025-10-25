
import KitapKarti from './KitapKarti';

function KitapListe({ kitaplar, handleToggleFavori }) {
  return (
    <div className="kitap-listesi">
      {/**/}
      {kitaplar.map((kitap) => (
       
        <KitapKarti
          key={kitap.id}
          {...kitap} 
          handleToggleFavori={handleToggleFavori}
        />
      ))}
    </div>
  );
}

export default KitapListe;