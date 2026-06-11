import { useState } from "react";
import { Alert } from "./components/Alert";

import Button from "./components/Button";

function App() {
  const [alertHello, setAlertHellotis] = useState(false);

  return (
    <div>
      {alertHello && (
        <Alert onClose={() => setAlertHellotis(false)}> My alert</Alert>
      )}
      <Button onClick={() => setAlertHellotis(true)}>My button</Button>
    </div>
  );
}

export default App;
