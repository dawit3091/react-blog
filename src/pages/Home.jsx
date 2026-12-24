import PostCard from '../components/PostCard.jsx';

function Home({ posts, loading, error }) {
  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Something went wrong: {error}</p>;
  if (posts.length === 0) return <p>No posts yet.</p>;

  return (
    <>
      <h1>Posts</h1>
      {posts.map((post) => <PostCard key={post.id} post={post} />)}
    </>
  );
}

export default Home;