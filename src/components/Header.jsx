import React, { useState, useEffect } from 'react';
import { Switch } from '@mui/material';
// import { Switch } from '@material-ui/core';

const Header = () => {
  const [darkMode, setDarkMode] = useState(true)

  const handleToggle = () => {
    setDarkMode(!darkMode)
  }
 useEffect(() => {
  if (darkMode) {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    document.querySelectorAll('.Card-Container-items').forEach(item => {
      item.classList.remove('light-mode');
    });
  } else {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    document.querySelectorAll('.Card-Container-items').forEach(item => {
      item.classList.add('light-mode');
    });
  }
}, [darkMode]);
  return (
     <div className="header">
     <div>
      <h1 className='header-h1'>Social Media DashBoard</h1>
      <p className='handle'>Total Followers: 23, 004</p>
     </div>
     <hr />
    <div className='toggle-container'>
       <label>{darkMode ? 'Dark Mode': 'Light Mode'} </label>
      <label className="switch">
      <input
        type="checkbox"
        checked={darkMode}
        onChange={handleToggle}
      />
      <span className="slider"></span>
      </label>
    </div>
    </div>
  )
}

export default Header
