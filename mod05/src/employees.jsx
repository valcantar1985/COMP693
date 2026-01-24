import React from 'react'
import ReactDOM from "react-dom/client"
import { BrowserRouter as Router } from 'react-router-dom';
import Page from './Page.jsx'
// import EmployeeList from './EmployeeList.jsx'

const root = ReactDOM.createRoot(document.getElementById('content'));
root.render(
    <Router>
      <React.StrictMode>
          <Page />
      </React.StrictMode>
    </Router>
);