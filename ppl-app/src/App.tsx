import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Contacts from './pages/Contacts';
import ContactProfile from './pages/ContactProfile';
import MyCard from './pages/MyCard';
import AIFollowups from './pages/AIFollowups';
import Team from './pages/Team';
import Discover from './pages/Discover';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="events" element={<Events />} />
          <Route path="events/:id" element={<EventDetail />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="contacts/:id" element={<ContactProfile />} />
          <Route path="my-card" element={<MyCard />} />
          <Route path="ai-followups" element={<AIFollowups />} />
          <Route path="team" element={<Team />} />
          <Route path="discover" element={<Discover />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
