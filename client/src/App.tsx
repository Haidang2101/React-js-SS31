import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ListPost from "./pages/ListPost";
import AddPost from "./pages/AddPost";
import EditPost from "./pages/EditPost";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/list-post" replace />} />
        <Route path="/list-post" element={<ListPost />} />
        <Route path="/add-post" element={<AddPost />} />
        <Route path="/edit-post/:id" element={<EditPost />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
