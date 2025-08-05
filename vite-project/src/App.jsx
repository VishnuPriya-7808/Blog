import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import GridBoxes from './components/GridBoxes';

const App = () => {
  return (
    <>
      <Header />
      <main>
        <GridBoxes />
      </main>
      <Footer />
    </>
  );
};

export default App;
