import Layout from "./Components/layout/Layout";
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <div><Layout/>
      <SpeedInsights />
    </div>
  );
}

export default App;
