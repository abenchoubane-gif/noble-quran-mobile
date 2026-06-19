import "./App.css";

const menuItems = [
  "Sourates",
  "Mémorisation",
  "La langue arabe",
  "Tajwid",
  "Invocations",
  "Hadiths",
  "Radio",
  "Paramètres",
];

export default function App() {
  return (
    <main className="app">
      <section className="topbar">
<img src="/logo.png" alt="Al-Qur'an" className="logo" />
        <strong>Al-Qur'an</strong>
        <button className="iconButton">☰</button>
      </section>

      <section className="hero">
        <p className="bismillah">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <h1>Le Noble Coran</h1>
        <p>
          Une lumière révélée à l'humanité. Découvrez les sourates, le tajwid,
          les invocations et la langue arabe.
        </p>
        <div className="heroActions">
          <button>Commencer</button>
          <button className="secondary">Invocations</button>
        </div>
      </section>
<section className="languages">
  <p>CHOISISSEZ VOTRE LANGUE</p>
  <div>
    <button>🇫🇷</button>
    <button>🇸🇦</button>
    <button>🇬🇧</button>
    <button>🇪🇸</button>
    <button>🇮🇹</button>
  </div>
</section>
      <section className="grid">
        {menuItems.map((item) => (
          <button key={item}>{item}</button>
        ))}
      </section>

      <section className="card">
        <span>🌙 Calendrier hégirien</span>
        <h2>04 Muharram 1448 H</h2>
        <p>Horaires de prière et rappels spirituels.</p>
      </section>

      <section className="card">
        <span>🧭 Boussole Qibla</span>
        <h2>Direction de la Kaaba</h2>
        <p>Activez la boussole pour trouver la Qibla.</p>
      </section>

      <section className="card radio">
        <span>🔴 LIVE 24H/24</span>
        <h2>The NobleQuran</h2>
        <p>Radio Coran en continu.</p>
      </section>
    </main>
  );
}