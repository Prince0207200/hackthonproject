import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Comments({ ticketId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  const fetchComments = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/comments/${ticketId}`);
      setComments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      // ✅ send `text`, not `comment`
      await axios.post(`http://localhost:5000/comments/${ticketId}`, { text: newComment });
      setNewComment('');
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [ticketId]);

  return (
    <div className="comments-section">
      <h4>Comments</h4>
      <form onSubmit={addComment} className="comment-form">
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {comments.map(c => (
          <li key={c.id}>
            {/* ✅ show `text` not `comment` */}
            {c.text} <span className="comment-date">{new Date(c.created_at).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Comments;
