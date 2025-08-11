import React, { useState, useEffect } from 'react';

function Blog() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [blogData, setBlogData] = useState([]);
  const apiUrl = "http://50.20.0.68:8000";

  useEffect(() => {
    const fetchData = async () => {
      console.log("get----------------");
      try {
        const response = await fetch(`${apiUrl}/blog`);
        if (response.ok) {
          const data = await response.json();
          console.log(data, "//////////////////////////////");
          setBlogData(data);
        } else {
          console.error('Failed to fetch blog data');
        }
      } catch (error) {
        console.error('Network error:', error);
      }
    };

    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${apiUrl}/blog`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, body }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Success:', data);
        setTitle('');
        setBody('');
        setBlogData((prevData) => [...prevData, data]);
      } else {
        const error = await response.json();
        console.error('Error:', error);
      }
    } catch (error) {
      console.error('Network error:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${apiUrl}/blogs/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Remove the deleted item from the state
        setBlogData(prevData => prevData.filter(item => item.id !== id));
        console.log('Blog post deleted successfully');
      } else {
        const error = await response.json();
        console.error('Error:', error);
      }
    } catch (error) {
      console.error('Network error:', error);
    }
  };

  return (
    <div>
      <h1>Blog Form</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>

      <h2>Blog:</h2>
      <ul>
        {blogData.map((item) => (
          <li key={item.id}>
            <span> Title: </span>
            {item.title}, Body: {item.body}
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Blog;