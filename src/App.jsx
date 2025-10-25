
import { useState, useEffect } from 'react'; 
import AramaCubugu from './components/AramaCubugu';
import KategoriFiltre from './components/KategoriFiltre';
import KitapListe from './components/KitapListe';
import FavoriPaneli from './components/FavoriPaneli';
import { kitaplar as baslangicKitaplari, kategoriler } from './data.js';

function App() {
  
  
  const [aramaMetni, setAramaMetni] = useState(() => {
    return localStorage.getItem('aramaMetni') || '';
  });


  const [kitapListesi, setKitapListesi] = useState(() => {
    const kayitliKitaplar = localStorage.getItem('kitapListesi');
  
    return kayitliKitaplar ? JSON.parse(kayitliKitaplar) : baslangicKitaplari;
  });
  
  const [seciliKategori, setSeciliKategori] = useState('all');

  
  useEffect(() => {
    localStorage.setItem('aramaMetni', aramaMetni);
  }, [aramaMetni]);

  useEffect(() => {
   
    localStorage.setItem('kitapListesi', JSON.stringify(kitapListesi));
  }, [kitapListesi]);


  
  const handleToggleFavori = (id) => {
    const guncelListe = kitapListesi.map((kitap) =>
      kitap.id === id ? { ...kitap, favorideMi: !kitap.favorideMi } : kitap
    );
    setKitapListesi(guncelListe);
  };

  const filtrelenmisKitaplar = kitapListesi.filter((kitap) => {
    const aramaSorgusu = aramaMetni.toLowerCase();
    const baslikMatch = kitap.baslik.toLowerCase().includes(aramaSorgusu);
    const yazarMatch = kitap.yazar.toLowerCase().includes(aramaSorgusu);
    
    const kategoriMatch =
      seciliKategori === 'all' || kitap.kategori === seciliKategori;

    return (baslikMatch || yazarMatch) && kategoriMatch;
  });

  const favoriler = kitapListesi.filter((kitap) => kitap.favorideMi);
  // ---------------------------------------------

  return (
    <div>
      <h1>Mini Kitaplık</h1>
      <div className="uygulama">
        <div className="sol-panel">
          <div className="filtre-alani">
            <AramaCubugu
              aramaMetni={aramaMetni}
              setAramaMetni={setAramaMetni}
            />
            <KategoriFiltre
              seciliKategori={seciliKategori}
              setSeciliKategori={setSeciliKategori}
              kategoriler={kategoriler}
            />
          </div>
          <KitapListe
            kitaplar={filtrelenmisKitaplar}
            handleToggleFavori={handleToggleFavori}
          />
        </div>
        
        <div className="sag-panel">
          <FavoriPaneli
            favoriler={favoriler}
            handleToggleFavori={handleToggleFavori}
          />
        </div>
      </div>
    </div>
  );
}

export default App;