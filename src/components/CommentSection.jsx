import React, { useEffect, useState } from 'react';
import { getComments, addComment } from '../services/api';
import { getToken } from '../utils/auth';
import { useParams } from 'react-router-dom';

export default function CommentSection() {
  const [comments, setComments] = useState([]); // ✅ default to empty array
  const [newComment, setNewComment] = useState('');
  const { id } = useParams();

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const token = getToken();
        const res = await getComments(id, token);
        setComments(res.data?.comments || []); // ✅ ensure it's always an array
      } catch (error) {
        console.error('Error fetching comments:', error);
        setComments([]); // fallback if error
      }
    };

    fetchComments();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = getToken();
      await addComment(id, { comment: newComment });
      setNewComment('');
      const res = await getComments(id, token);
      setComments(res.data?.comments || []); // refresh comments after adding
    } catch (err) {
      console.error('Error adding comment:', err);
    }
  };

  return (
    <div className="mt-5">
      <h4>Comments</h4>
      <ul className="list-group mb-3">
        {comments && comments.length > 0 ? (
          comments.map((c, i) => (
            <li key={i} className="list-group-item">{c.comment}</li>
          ))
        ) : (
          <li className="list-group-item">No comments yet.</li>
        )}
      </ul>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <textarea
            className="form-control"
            rows="3"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Add Comment</button>
      </form>
    </div>
  );
}
