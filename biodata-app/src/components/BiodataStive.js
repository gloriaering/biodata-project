import React from 'react';

function BiodataStive({ setSelected }) {
  return (
    <div className="biodata">
      <h2>About Stive</h2>
      <p><strong>Name:</strong> Stive Sindar</p>
      <p><strong>Age:</strong> 15</p>
      <p><strong>School:</strong> SMK NEGERI 3 MANADO</p>
      <p><strong>Class:</strong> XI PPLG 2</p>
      <p><strong>Address:</strong> Manado, Sulawesi Utara</p>
      <p><strong>Instagram:</strong> <a href="https://www.instagram.com/ip_86_?igsh=MW9tY213MG1vYm80aA==" target="_blank">@stive_sindar</a></p>

      <button className="back-button" onClick={() => setSelected("welcome")}>
        🔙 Back to Home
      </button>
    </div>
  );
}

export default BiodataStive;
