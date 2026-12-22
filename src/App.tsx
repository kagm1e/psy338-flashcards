import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Overview from "./pages/Overview";
import Flashcards from "./pages/Flashcards";
import Study from "./pages/Study";
import ReadingGuide from "./pages/ReadingGuide";
import WritingGuide from "./pages/WritingGuide";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Overview />
            </Layout>
          }
        />
        <Route
          path="/flashcards"
          element={
            <Layout>
              <Flashcards />
            </Layout>
          }
        />
        <Route
          path="/flashcards/:chapterId"
          element={
            <Layout>
              <Study />
            </Layout>
          }
        />
        <Route
          path="/doc-hieu"
          element={
            <Layout>
              <ReadingGuide />
            </Layout>
          }
        />
        <Route
          path="/viet-tinh-huong"
          element={
            <Layout>
              <WritingGuide />
            </Layout>
          }
        />
        <Route
          path="/flashcards-cu"
          element={<Navigate to="/flashcards" replace />}
        />
        <Route
          path="*"
          element={
            <Layout>
              <NotFound />
            </Layout>
          }
        />
      </Routes>
    </>
  );
}
