import { RouterProvider } from "react-router-dom";
import Routes from "./route/route";

function App() {
  return (
    <div className="app-shell">
      <RouterProvider router={Routes} />
    </div>
  );
}

export default App;
