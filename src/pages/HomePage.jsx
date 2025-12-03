import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../redux/actions/postsActions';
import PostCard from '../components/PostCard';
import Loading from '../components/Loading';
import './HomePage.css';

const HomePage = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector(state => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="container">
        <header className="header">
          <h1>Social Media App</h1>
        </header>
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <header className="header">
          <h1>Social Media App</h1>
        </header>
        <div className="error">
          <p>Error: {error}</p>
          <button onClick={() => dispatch(fetchPosts())}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Social Media App</h1>
      </header>
      <div className="posts-grid">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;