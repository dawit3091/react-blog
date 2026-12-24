import { Routes, Route } from 'react-router';
import Home from './pages/Home.jsx';
import PostDetail from './pages/PostDetail.jsx';
import NewPost from './pages/NewPost.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  return (
    <>
    <Navbar />
    <main>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/posts/:id" element={<PostDetail />} />
      <Route path="/new" element={<NewPost />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    </main>
    </>
    
  );
}

export default App;