function BiodataGlorya({ setSelected }) {
  return (
    <div className="biodata">
      <h2>About Glorya</h2>
      <p><strong>Name:</strong> Frisilia Glorya Ering</p>
      <p><strong>Age:</strong> 15</p>
      <p><strong>School:</strong> SMK NEGERI 3 MANADO</p>
      <p><strong>Class:</strong> XI PPLG 2</p>
      <p><strong>Address:</strong> Manado, Sulawesi Utara</p>
      <p><strong>Instagram:</strong> <a href="https://www.instagram.com/gloria_ering?igsh=M2VhZzJ1ZDBocWR3" target="_blank">@gloria_ering</a></p>

      <button className="back-button" onClick={() => setSelected("welcome")}>
        🔙 Back to Home
      </button>
    </div>
  );
}

export default BiodataGlorya;
