export const MockTests = () => {
  const mockTests = [
    {
      id: '1',
      title: 'UPSC Prelims Mock Test 1',
      duration: 120,
      questions: 100,
      attempts: 1250,
      difficulty: 'Medium',
    },
    {
      id: '2',
      title: 'UPSC Prelims Mock Test 2',
      duration: 120,
      questions: 100,
      attempts: 980,
      difficulty: 'Hard',
    },
    {
      id: '3',
      title: 'UPSC Mains Mock Test 1',
      duration: 180,
      questions: 5,
      attempts: 650,
      difficulty: 'Hard',
    },
  ];

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mock Tests</h1>
        <p className="text-gray-600">Practice with simulated UPSC exam conditions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTests.map((test) => (
          <div key={test.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">{test.title}</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Duration</span>
                <span className="font-medium text-gray-900">{test.duration} minutes</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Questions</span>
                <span className="font-medium text-gray-900">{test.questions}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Difficulty</span>
                <span className={`font-medium px-2 py-1 rounded ${
                  test.difficulty === 'Hard' ? 'bg-red-100 text-red-700' :
                  test.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {test.difficulty}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Attempts</span>
                <span className="font-medium text-gray-900">{test.attempts.toLocaleString()}</span>
              </div>
            </div>
            <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition">
              Start Test
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};



