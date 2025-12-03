 import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post }) => {
  const navigate = useNavigate();
  
  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  const handleClick = () => {
    navigate(`/item/${post.id}`);
  };

  return (
    <div className="post-card" onClick={handleClick}>
      <img 
        src={`https://picsum.photos/200?random=${post.id}`} 
        alt={post.title}
        className="post-image"
      />
      <div className="post-content">
        <p className="post-user">User ID: {post.userId}</p>
        <h3 className="post-title">{truncateText(post.title, 40)}</h3>
        <p className="post-body">{truncateText(post.body, 80)}</p>
        {post.body.length > 80 && (
          <span className="read-more">Read More...</span>
        )}
      </div>
    </div>
  );
};

export default PostCard;