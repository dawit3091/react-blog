import { Routes, Route } from 'react-router';
import Home from './pages/Home.jsx';
import PostDetail from './pages/PostDetail.jsx';
import NewPost from './pages/NewPost.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import Navbar from './components/Navbar.jsx';

import { useState, useEffect } from 'react';



function App() {

const [posts, setPosts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

function addPost(post) {
  setPosts((prev) => [post, ...prev]);
}

useEffect(() => {
  const controller = new AbortController();

  async function loadPosts() {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10', {
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setPosts((prev) => [...prev, ...data]);
      setLoading(false);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message);
      setLoading(false);
    }
  }

  loadPosts();
  return () => controller.abort();
}, []);




  return (
    <>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Home posts={posts} loading={loading} error={error} />} />      
        <Route path="/posts/:id" element={<PostDetail posts={posts} />} />      
        <Route path="/new" element={<NewPost addPost={addPost} />} />      
          <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
    </Routes>
    </main>
    </>
    
  );
}

export default App;