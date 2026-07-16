import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { Provider } from 'react-redux'
import { store } from './redux/store'
import './styles/global.css';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <AuthProvider >
          <App />
        </AuthProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode>
);