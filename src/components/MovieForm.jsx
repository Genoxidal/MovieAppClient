import React from 'react';

export default function MovieForm({ formData, handleChange, handleSubmit, editingId }) {
  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="row">
        {['title', 'director', 'year', 'description', 'genre'].map((field, idx) => (
          <div className="col-md-4 mb-2" key={idx}>
            <input
              type={field === 'year' ? 'number' : 'text'}
              name={field}
              className="form-control"
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
      </div>
      <button id="addMovie" type="submit" className="btn btn-dark">
        {editingId ? "Update Movie" : "Add Movie"}
      </button>
    </form>
  );
}
