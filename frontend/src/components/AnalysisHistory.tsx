import React, { useState, useEffect } from 'react';
import type { AnalysisResult } from '../services/api';

interface HistoryRecord {
  id: string;
  symptoms: string;
  extractedSymptoms: any[];
  results: AnalysisResult;
  timestamp: string;
}

interface AnalysisHistoryProps {
  history: HistoryRecord[];
}

const AnalysisHistory: React.FC<AnalysisHistoryProps> = ({ history }) => {
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState<HistoryRecord[]>(history);
  const [selected, setSelected] = useState<HistoryRecord[]>([]);

  useEffect(() => {
    if (!search) {
      setFiltered(history);
    } else {
      setFiltered(
        history.filter(h =>
          h.symptoms.toLowerCase().includes(search.toLowerCase()) ||
          h.results.possibleConditions.some(c => c.name.toLowerCase().includes(search.toLowerCase()))
        )
      );
    }
  }, [search, history]);

  function handleExport() {
    // Export as plain text report
    let report = 'Analysis History Report\n\n';
    filtered.forEach(record => {
      const date = new Date(record.timestamp).toLocaleString();
      const topCondition = record.results.possibleConditions[0]?.name || 'N/A';
      const probability = record.results.possibleConditions[0]?.probability ? (record.results.possibleConditions[0].probability * 100).toFixed(1) + '%' : 'N/A';
      const risk = record.results.riskAssessment?.riskLevel || 'N/A';
      const confidence = record.results.confidence ? Math.round(record.results.confidence * 100) + '%' : 'N/A';
      report += `Date: ${date}\n`;
      report += `Symptoms: ${record.symptoms}\n`;
      report += `Top Condition: ${topCondition} (Probability: ${probability})\n`;
      report += `Risk: ${risk}\n`;
      report += `Confidence: ${confidence}\n`;
      report += `-----------------------------\n`;
    });
    if (filtered.length === 0) {
      report += 'No analysis history found.\n';
    }
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analysis_history_report.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleSelect(record: HistoryRecord) {
    setSelected(sel =>
      sel.some(r => r.id === record.id)
        ? sel.filter(r => r.id !== record.id)
        : [...sel, record]
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Analysis History</h3>
        <div className="flex gap-2 items-center">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search symptoms or conditions..."
            className="px-3 py-2 border rounded text-sm"
          />
          <button
            onClick={handleExport}
            className="px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
          >
            Export
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2">Select</th>
              <th className="p-2">Date</th>
              <th className="p-2">Symptoms</th>
              <th className="p-2">Top Condition</th>
              <th className="p-2">Risk</th>
              <th className="p-2">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(record => (
              <tr key={record.id} className="border-b hover:bg-blue-50">
                <td className="p-2 text-center">
                  <input
                    type="checkbox"
                    checked={selected.some(r => r.id === record.id)}
                    onChange={() => handleSelect(record)}
                  />
                </td>
                <td className="p-2">{new Date(record.timestamp).toLocaleString()}</td>
                <td className="p-2 max-w-xs truncate" title={record.symptoms}>{record.symptoms}</td>
                <td className="p-2">
                  {record.results.possibleConditions[0]?.name || 'N/A'}
                </td>
                <td className="p-2">
                  {record.results.riskAssessment.riskLevel}
                </td>
                <td className="p-2">
                  {Math.round(record.results.confidence * 100)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected.length > 1 && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded p-4">
          <h4 className="font-semibold text-blue-800 mb-2">Compare Selected Analyses</h4>
          <div className="flex flex-wrap gap-4">
            {selected.map(r => (
              <div key={r.id} className="bg-white border border-gray-200 rounded p-3 min-w-[200px]">
                <div className="text-xs text-gray-500 mb-1">{new Date(r.timestamp).toLocaleString()}</div>
                <div className="font-medium text-blue-700 mb-1">{r.symptoms}</div>
                <div className="text-xs text-gray-600 mb-1">Top: {r.results.possibleConditions[0]?.name || 'N/A'}</div>
                <div className="text-xs text-gray-600">Risk: {r.results.riskAssessment.riskLevel}, Confidence: {Math.round(r.results.confidence * 100)}%</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisHistory; 