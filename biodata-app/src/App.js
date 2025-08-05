import './App.css';
import { useState } from 'react';
import Sidebar from './components/sidebar';
import Welcome from './components/welcome';
import BiodataGlorya from './components/BiodataGlorya';
import BiodataIndah from './components/BiodataIndah';
import BiodataStive from './components/BiodataStive';
import BiodataPutra from './components/BiodataPutra';

function App() {
  const [selected, setSelected] = useState("welcome");

  const renderContent = () => {
    switch (selected) {
      case "glorya":
        return <BiodataGlorya setSelected={setSelected} />;
      case "indah":
        return <BiodataIndah setSelected={setSelected} />;
        case "stive":
        return <BiodataStive setSelected={setSelected} />;
        case "putra":
        return <BiodataPutra setSelected={setSelected} />;
      default:
        return <Welcome/>
    }
    
  };

  return (
    <div className="app">
      <Sidebar setSelected={setSelected} />
      <div className="content">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
