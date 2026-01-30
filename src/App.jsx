import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.scss";
import Header from "./components/Header";
import ActionsComponent from "./components/actions/ActionsComponent";
import TeamTable from "./components/table/TeamTable";
import TableFooter from "./components/table/TableFooter";

function App() {

  return (
    <>
      <Header />
      <ActionsComponent />
      <TeamTable />
      <TableFooter />
    </>
  );
}

export default App;
