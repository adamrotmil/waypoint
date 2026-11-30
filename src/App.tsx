import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { AppShell } from "./layout/AppShell";
import { AskPage } from "./features/ask/AskPage";
import { ReviewPage } from "./features/review/ReviewPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<AskPage />} />
          <Route path="review" element={<ReviewPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
