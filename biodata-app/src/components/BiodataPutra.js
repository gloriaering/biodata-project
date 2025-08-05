import React from 'react';

function BiodataPutra({ setSelected }) {
  return (
    <div className="biodata">
      <h2>About Putra</h2>
      <p><strong>Name:</strong> Putra Warane Mamentu</p>
      <p><strong>Age:</strong> 15</p>
      <p><strong>School:</strong> SMK NEGERI 3 MANADO</p>
      <p><strong>Class:</strong> XI PPLG 2</p>
      <p><strong>Address:</strong> Manado, Sulawesi Utara</p>
      <p><strong>Instagram:</strong> <a href="https://www.instagram.com/warramamentu?igsh=MXVsNWhuODlqN3ZweQ==" target="_blank">@putra_mamentu</a></p>

      <button className="back-button" onClick={() => setSelected("welcome")}>
        🔙 Back to Home
      </button>
    </div>
  );
}

export default BiodataPutra;
