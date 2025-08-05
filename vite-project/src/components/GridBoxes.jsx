
import React from 'react';
import './GridBoxes.css';
import { Link } from 'react-router-dom';

const GridBoxes = () => {
  return (
    <section className="grid-container">
      <div className="grid-box">
        <h3>Blog Post 1</h3>
        <p>This is a preview of the first blog post.</p>
        <Link to="/blog1" className="read-more-btn">Read More</Link>
      </div>
      <div className="grid-box">
        <h3>Blog Post 2</h3>
        <p>This is a preview of the second blog post.</p>
        <Link to="/blog2" className="read-more-btn">Read More</Link>
      </div>
      <div className="grid-box">
        <h3>Blog Post 3</h3>
        <p>This is a preview of the third blog post.</p>
        <Link to="/blog3" className="read-more-btn">Read More</Link>
      </div>
    </section>
  );
};

export default GridBoxes;
