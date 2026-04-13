export const StudyMaterial = () => {
  const materials = [
    {
      id: '1',
      title: 'Indian Polity - Complete Notes',
      category: 'Polity',
      type: 'PDF',
      size: '2.5 MB',
      downloads: 1250,
    },
    {
      id: '2',
      title: 'History - Timeline Chart',
      category: 'History',
      type: 'PDF',
      size: '1.8 MB',
      downloads: 980,
    },
    {
      id: '3',
      title: 'Geography - Maps Collection',
      category: 'Geography',
      type: 'PDF',
      size: '5.2 MB',
      downloads: 750,
    },
    {
      id: '4',
      title: 'Economics - Formulas Sheet',
      category: 'Economics',
      type: 'PDF',
      size: '1.2 MB',
      downloads: 1100,
    },
    {
      id: '5',
      title: 'Science & Technology - Current Affairs',
      category: 'Science',
      type: 'PDF',
      size: '3.1 MB',
      downloads: 890,
    },
    {
      id: '6',
      title: 'Environment - Important Topics',
      category: 'Environment',
      type: 'PDF',
      size: '2.3 MB',
      downloads: 650,
    },
  ];

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Study Material</h1>
        <p className="text-gray-600">Download comprehensive study materials for UPSC preparation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materials.map((material) => (
          <div key={material.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-indigo-100 rounded-lg p-3">
                <svg className="h-6 w-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{material.category}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{material.title}</h3>
            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
              <span>{material.type} • {material.size}</span>
              <span>{material.downloads.toLocaleString()} downloads</span>
            </div>
            <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center justify-center space-x-2">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};



