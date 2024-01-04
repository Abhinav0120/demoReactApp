import React from 'react';
import './App.css';

import Routes from './routes/MyRoutes';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className="App">
      <ToastContainer/>
        <Routes />
    </div>
  );
}

export default App;
