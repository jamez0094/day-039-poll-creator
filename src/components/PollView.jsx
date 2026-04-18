import React, { useEffect, useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { getPollById, voteOnPoll } from '../api/pollsApi';

function PollView() {
  const { id } = useParams();
  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState(null);

  const fetchPoll = async () => {
    try {
      const response = await getPollById(id);
      setPoll(response.data);
    } catch (err) {
      console.error('Error fetching poll:', err);
      setError('Failed to load poll. It might not exist.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPoll();
  }, [id]);

  const totalVotes = useMemo(() => {
    if (!poll) return 0;
    return poll.options.reduce((sum, option) => sum + option.votes, 0);
  }, [poll]);

  const handleVote = async (optionId) => {
    try {
      await voteOnPoll(id, optionId);
      setHasVoted(true);
      setSelectedOptionId(optionId);
      // Re-fetch poll to get updated vote counts
      await fetchPoll(); 
    } catch (err) {
      console.error('Error submitting vote:', err);
      setError('Failed to submit vote. Please try again.');
    }
  };

  if (loading) {
    return <div className="text-center text-gray-600 text-xl mt-8">Loading poll...</div>;
  }

  if (error) {
    return <div className="text-center text-red-600 text-xl mt-8">Error: {error}</div>;
  }

  if (!poll) {
    return <div className="text-center text-gray-600 text-xl mt-8">Poll not found.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">{poll.question}</h2>

      <div className="space-y-4">
        {poll.options.map((option) => (
          <div key={option.id} className="">
            {!hasVoted ? (
              <button
                onClick={() => handleVote(option.id)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-200 ease-in-out transform hover:-translate-y-1"
              >
                {option.text}
              </button>
            ) : (
              <div className="flex items-center bg-gray-100 p-3 rounded-lg border border-gray-200">
                <span className={`text-lg font-medium ${selectedOptionId === option.id ? 'text-indigo-600' : 'text-gray-800'}`}>
                  {option.text}
                </span>
                {totalVotes > 0 && (
                  <span className="ml-auto text-lg font-semibold text-indigo-700">
                    {((option.votes / totalVotes) * 100).toFixed(1)}%
                    <span className="ml-2 text-gray-500 text-sm">({option.votes} votes)</span>
                  </span>
                )}
                {totalVotes === 0 && (
                  <span className="ml-auto text-gray-500 text-sm">(0 votes)</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      {hasVoted && <p className="mt-6 text-center text-gray-600 text-lg">Thank you for voting!</p>}
      <p className="mt-4 text-center text-gray-500 text-sm">Total votes: {totalVotes}</p>
    </div>
  );
}

export default PollView;
