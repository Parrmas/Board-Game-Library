import { BrowserRouter } from "react-router-dom";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex w-full h-screen">
      <Sidebar />
    </div>
  );
}

export default App;
