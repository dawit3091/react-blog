import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';

function PostDetail({ posts }) {
  const { id } = useParams();
  const localPost = posts.find((p) => p.id === Number(id));
  const [result, setResult] = useState({ id: null, post: null, error: '' });

  useEffect(() => {
    if (localPost) return;
    const controller = new AbortController();

    async function loadPost() {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Post not found');
        setResult({ id, post: await res.json(), error: '' });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setResult({ id, post: null, error: err.message });
      }
    }

    loadPost();
    return () => controller.abort();
  }, [id, localPost]);

  const isCurrent = result.id === id;
  const post = localPost || (isCurrent ? result.post : null);

  if (!post && isCurrent && result.error) return <p>{result.error}</p>;
  if (!post) return <p>Loading post...</p>;

  return (
    <article>
      <Link to="/">← Back</Link>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}

export default PostDetail;