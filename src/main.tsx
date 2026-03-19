import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import Routes from './routes'

import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.css";

import './index.css'
import './scss/style.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Routes/>
  </StrictMode>,
)
