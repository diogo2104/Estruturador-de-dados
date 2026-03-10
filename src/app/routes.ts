import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import Arquivos from "./components/Arquivos";
import Dados from "./components/Dados";
import Relatorios from "./components/Relatorios";
import Configuracoes from "./components/Configuracoes";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "arquivos", Component: Arquivos },
      { path: "dados", Component: Dados },
      { path: "relatorios", Component: Relatorios },
      { path: "configuracoes", Component: Configuracoes },
    ],
  },
]);
