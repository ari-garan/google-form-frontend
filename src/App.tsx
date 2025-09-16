import { BrowserRouter } from "react-router-dom";
import "./App.css";
import { AppRoutes } from "./routes/route";
import Nav from "./components/Nav";

const App = () =>{
  return(
    <>
      <BrowserRouter>
        <Nav />
        <AppRoutes/>
      </BrowserRouter>
    </>
  )
}
export default App;