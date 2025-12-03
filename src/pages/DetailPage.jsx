 import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Loading from '../components/Loading';
import './DetailPage.css';

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, loading } = useSelector(state => state.posts);
  
  const post = posts.find(p => p.id === parseInt(id));

  if (loading) {
    return (
      <div className="container">
        <Loading />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container">
        <div className="error">
          <p>Post not found</p>
          <button onClick={() => navigate('/')}>Go Back Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Social Media App</h1>
      </header>
      <div className="detail-page">
        <h2 className="detail-title">Details Page For Post With ID ${post.id}</h2>
        <img 
          src={`https://picsum.photos/300?random=${post.id}`} 
          alt={post.title}
          className="detail-image"
        />
        <div className="detail-content">
          <p className="detail-info">User Id : {post.userId}</p>
          <p className="detail-info">Title : {post.title}</p>
          <p className="detail-info">Body : {post.body}</p>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;