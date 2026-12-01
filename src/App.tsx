import "./App.css";
import ProgressBar from "./ProgressBar";

const PROGRESS_VALUE = 0;

function App() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <h1>Progress Bar</h1>
      <ProgressBar initialProgress={PROGRESS_VALUE} />
    </main>
  );
}

export default App;
