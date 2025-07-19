import { useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import axios from "axios";
import { url } from "./utils/general";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Routes from "./routes";
import { useTheme } from "./hooks/useTheme";
import { IconContext } from "react-icons/lib";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const { theme } = useTheme();

  useEffect(() => {
    axios.defaults.baseURL = url;
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <IconContext.Provider value={{ size: "20px" }}>
        <Router>
          <AuthProvider>
            <main className={`App theme-${theme}`}>
              <Routes />
            </main>
          </AuthProvider>
        </Router>
      </IconContext.Provider>
    </QueryClientProvider>
  );
}

export default App;
