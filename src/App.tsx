import "./App.css";
import Layout from "@/Layout/Layout.tsx";
import DailyMeal from "@/Pages/DailyMeal.tsx";
import Router from "./Routers";

function App() {
  return (
    <>
      <Layout>
        <Router />
      </Layout>
    </>
  );
}

export default App;
