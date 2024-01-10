import React from 'react';
import './App.css';

import Routes from './routes/MyRoutes';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentAuthUserAsync, authenticationTokenSelector } from './features/authentication/authenticationSlice';
import { useEffect } from 'react';

function App() {

  // const dispatch = useDispatch();
	// const token = localStorage.getItem("token") || null;
  // console.log(token);

  return (
    <div className="App">
      <ToastContainer/>
        <Routes />
    </div>
  );
}

export default App;
