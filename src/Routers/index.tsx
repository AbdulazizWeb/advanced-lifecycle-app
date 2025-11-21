import DailyMeal from "@/Pages/DailyMeal";
import Finance from "@/Pages/Finance";
import Habits from "@/Pages/Habits";
import { Routes, Route } from "react-router";

function Router() {
  return (
    <Routes>
      <Route index element={<Finance />} />
      <Route path="daily-meal" element={<DailyMeal />} />
      <Route path="habits" element={<Habits />} />
    </Routes>
  );
}

export default Router;
