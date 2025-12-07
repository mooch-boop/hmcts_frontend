import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'

import Home from './pages/Home';
import NewTask from './pages/NewTask';
import TaskList from './pages/TaskList';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<NewTask/>} />
        <Route path="/tasks" element={<TaskList/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
