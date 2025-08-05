import React from 'react';
import './GridBoxes.css';

const GridBoxes = () => {
  return (
    <section className="grid-container">
      <div className="grid-box">
        <h3>Blog Post 1</h3>
        <p>This is a preview of the first blog post.</p>
      </div>
      <div className="grid-box">
        <h3>Blog Post 2</h3>
        <p>This is a preview of the second blog post.</p>
      </div>
      <div className="grid-box">
        <h3>Blog Post 3</h3>
        <p>This is a preview of the third blog post.</p>
      </div>
    </section>
  );
};

export default GridBoxes;
