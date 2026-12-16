import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router } from "react-router-dom";

import { FooterNavigation } from "./features/navigation";
import AppRoutes from "./routes.jsx";

const queryClient = new QueryClient();

// The theme provider is mounted once, around <App />, in index.jsx.
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppRoutes />
        <FooterNavigation />
      </Router>
    </QueryClientProvider>
  );
}

export default App;
