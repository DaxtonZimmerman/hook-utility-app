import Header from "./components/Header.jsx";
import TogglePanel from "./components/TogglePanel.jsx";
import CounterCard from "./components/CounterCard.jsx";
import SavedNote from "./components/SavedNote.jsx";

function App() {
  return (
    <main className="page">
      <Header />
      <div className="grid">
        <CounterCard />
        <SavedNote />
        <TogglePanel />
      </div>
    </main>
  );
}

export default App;
