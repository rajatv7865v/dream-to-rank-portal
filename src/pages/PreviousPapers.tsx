export const PreviousPapers = () => {
  const papers = [
    {
      id: '1',
      year: '2023',
      exam: 'UPSC Prelims',
      paper: 'General Studies Paper I',
      downloadUrl: '#',
    },
    {
      id: '2',
      year: '2023',
      exam: 'UPSC Prelims',
      paper: 'CSAT Paper II',
      downloadUrl: '#',
    },
    {
      id: '3',
      year: '2022',
      exam: 'UPSC Prelims',
      paper: 'General Studies Paper I',
      downloadUrl: '#',
    },
    {
      id: '4',
      year: '2022',
      exam: 'UPSC Prelims',
      paper: 'CSAT Paper II',
      downloadUrl: '#',
    },
    {
      id: '5',
      year: '2021',
      exam: 'UPSC Prelims',
      paper: 'General Studies Paper I',
      downloadUrl: '#',
    },
    {
      id: '6',
      year: '2021',
      exam: 'UPSC Prelims',
      paper: 'CSAT Paper II',
      downloadUrl: '#',
    },
  ];

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Previous Papers</h1>
        <p className="text-gray-600">Download and practice with previous year UPSC question papers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {papers.map((paper) => (
          <div key={paper.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-indigo-100 rounded-lg px-3 py-1">
                <span className="text-indigo-700 font-semibold text-sm">{paper.year}</span>
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{paper.exam}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{paper.paper}</h3>
            <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center justify-center space-x-2">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download PDF</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};



