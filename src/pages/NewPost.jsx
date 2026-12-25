import { useState } from 'react';
import { useNavigate } from 'react-router';

function NewPost({ addPost }) {
  const [form, setForm] = useState({ title: '', body: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault(); // stops the page reload

    const found = {};
    if (form.title.trim().length < 3) found.title = 'Title needs at least 3 characters';
    if (form.body.trim().length < 10) found.body = 'Body needs at least 10 characters';
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    addPost({ id: Date.now(), title: form.title.trim(), body: form.body.trim() });
    navigate('/');
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>New Post</h1>

      <label htmlFor="title">Title</label>
      <input id="title" name="title" value={form.title} onChange={handleChange} />
      {errors.title && <p className="error">{errors.title}</p>}

      <label htmlFor="body">Body</label>
      <textarea id="body" name="body" rows="6" value={form.body} onChange={handleChange} />
      {errors.body && <p className="error">{errors.body}</p>}

      <button type="submit">Publish</button>
    </form>
  );
}

export default NewPost;