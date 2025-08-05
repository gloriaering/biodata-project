// Hapus baris ini karena sudah pakai App.css
function Sidebar({ setSelected }) {
  return (
    <div className="sidebar">
      <h2>Menu</h2>
      <ul>
        <li onClick={() => setSelected("glorya")}>About Glorya</li>
        <li onClick={() => setSelected("indah")}>About Indah</li>
      <li onClick={() => setSelected("stive")}>About Stive</li>
      <li onClick={() => setSelected("putra")}>About Putra</li>
      </ul>
    </div>
  );
}

export default Sidebar;
