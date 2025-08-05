function Welcome() {
  return (
    <div className="welcome">
      <h1>Welcome! 👋</h1>
      <p className="intro">Tap the menu ≡ to get to know us more!</p>

      <div className="profiles">
        <div className="person">
          <img src="/glorya.jpg" alt="Glorya" />
          <p>Glorya</p>
        </div>
        <div className="person">
          <img src="/indah.jpg" alt="Indah" />
          <p>Indah</p>
        </div>
        <div className="person">
          <img src="/stive.jpg" alt="Stive" />
          <p>Stive</p>
        </div>
        <div className="person">
          <img src="/putra.jpg" alt="Putra" />
          <p>Putra</p>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
