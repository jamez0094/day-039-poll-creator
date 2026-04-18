import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import PollList from './components/PollList';
import PollForm from './components/PollForm';
import PollView from './components/PollView';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto p-4">
          <Routes>
            <Route path="/" element={<PollList />} />
            <Route path="/create" element={<PollForm />} />
            <Route path="/polls/:id" element={<PollView />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
