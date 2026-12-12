import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { AuthProvider } from "./features/auth/context/AuthContext";
import { UserProvider } from "./features/auth/context/UserContext";

import { ModalProvider } from "./features/ui";
import { ColorModeProvider } from "./features/theme";
import { CalendarProvider } from "./features/events/index";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <QueryClientProvider client={queryClient}>
  <React.StrictMode>
    <AuthProvider>
      <UserProvider>
        <ColorModeProvider>
          <CalendarProvider>
            <ModalProvider>
              <App />
            </ModalProvider>
          </CalendarProvider>
        </ColorModeProvider>
      </UserProvider>
    </AuthProvider>
  </React.StrictMode>,
  // </QueryClientProvider>
);
