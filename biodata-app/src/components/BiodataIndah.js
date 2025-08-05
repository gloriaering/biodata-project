function BiodataIndah({ setSelected }) {
  return (
    <div className="biodata">
      <h2>About Indah</h2>
      <p><strong>Name:</strong> Fitri Indah Nurmidin</p>
      <p><strong>Age:</strong> 15</p>
      <p><strong>School:</strong> SMK NEGERI 3 MANADO</p>
      <p><strong>Class:</strong> XI PPLG 2</p>
      <p><strong>Address:</strong> Manado, Sulawesi Utara</p>
      <p><strong>Instagram:</strong> <a href="https://www.instagram.com/_ndahhh_06?utm_source=qr&igsh=MTJ2dzk4eGZoc3IyNA==" target="_blank">@ndahh_nurmidin</a></p>

      <button className="back-button" onClick={() => setSelected("welcome")}>
        🔙 Back to Home
      </button>
    </div>
  );
}

export default BiodataIndah;
