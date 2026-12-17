import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Stories from "../pages/Stories";
import AiVa from "../pages/AiVa";
import AiVaChat from "../pages/AiVaChat";
import StoryDetail from "../pages/StoryDetail";
import Explore from "../pages/Explore";
import District from "../pages/District";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/stories/:storyId" element={<StoryDetail />} />
        <Route path="/aiva/chat" element={<AiVaChat />} />
        <Route path="/aiva" element={<AiVa />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/himachal/:districtId" element={<District />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;