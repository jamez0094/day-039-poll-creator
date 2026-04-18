import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPolls } from '../api/pollsApi';

function PollList() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const response = await getPolls();
        setPolls(response.data);
      } catch (err) {
        console.error('Error fetching polls:', err);
        setError('Failed to load polls. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPolls();
  }, []);

  if (loading) {
    return <div className="text-center text-gray-600 text-xl mt-8">Loading polls...</div>;
  }

  if (error) {
    return <div className="text-center text-red-600 text-xl mt-8">Error: {error}</div>;
  }

  if (polls.length === 0) {
    return (
      <div className="text-center text-gray-600 text-xl mt-8">
        No polls available. <Link to="/create" className="text-indigo-600 hover:underline">Create one</Link>!
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Available Polls</h2>
      <div className="grid gap-4">
        {polls.map((poll) => (
          <Link to={`/polls/${poll.id}`} key={poll.id} className="block">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{poll.question}</h3>
              <p className="text-gray-600">Click to view and vote</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default PollList;
