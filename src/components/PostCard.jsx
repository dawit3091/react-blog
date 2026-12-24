import { Link } from 'react-router';

function PostCard({ post }) {
  return (
    <article>
      <h2><Link to={`/posts/${post.id}`}>{post.title}</Link></h2>
      <p>{post.body.slice(0, 80)}...</p>
    </article>
  );
}

export default PostCard;