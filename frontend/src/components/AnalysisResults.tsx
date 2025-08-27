import React from 'react';
import { Bar, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
} from 'chart.js';
import type { AnalysisResult } from '../services/api';
import { AlertTriangle, CheckCircle, XCircle, Info } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement
);

interface AnalysisResultsProps {
  analysis: AnalysisResult;
}

const riskColors = {
  LOW: 'bg-green-500',
  MEDIUM: 'bg-yellow-400',
  HIGH: 'bg-orange-500',
  EMERGENCY: 'bg-red-600',
};

const riskIcons = {
  LOW: CheckCircle,
  MEDIUM: Info,
  HIGH: AlertTriangle,
  EMERGENCY: XCircle,
};

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ analysis }) => {
  // Probability Bar Chart Data
  const barData = {
    labels: analysis.possibleConditions.map(c => c.name),
    datasets: [
      {
        label: 'Probability',
        data: analysis.possibleConditions.map(c => Math.round(c.probability * 100)),
        backgroundColor: analysis.possibleConditions.map(c => {
          switch (analysis.riskAssessment.riskLevel) {
            case 'LOW': return '#22c55e';
            case 'MEDIUM': return '#facc15';
            case 'HIGH': return '#fb923c';
            case 'EMERGENCY': return '#ef4444';
            default: return '#38bdf8';
          }
        }),
      },
    ],
  };

  // Symptom Severity Radar Chart Data
  const radarData = {
    labels: analysis.extractedSymptoms.map(s => s.term),
    datasets: [
      {
        label: 'Severity (1-10)',
        data: analysis.extractedSymptoms.map(s => {
          if (s.severity === 'severe') return 10;
          if (s.severity === 'moderate') return 6;
          if (s.severity === 'mild') return 3;
          return 1;
        }),
        backgroundColor: 'rgba(59,130,246,0.2)',
        borderColor: '#2563eb',
        pointBackgroundColor: '#2563eb',
      },
    ],
  };

  const RiskIcon = riskIcons[analysis.riskAssessment.riskLevel];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Risk Level Visualization */}
      <div className="flex items-center gap-4 mb-6">
        <RiskIcon className={`w-10 h-10 ${riskColors[analysis.riskAssessment.riskLevel]} text-white rounded-full p-2`} />
        <div>
          <h2 className="text-2xl font-bold capitalize">Risk Level: {analysis.riskAssessment.riskLevel}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className={`inline-block w-4 h-4 rounded-full ${riskColors[analysis.riskAssessment.riskLevel]}`}></span>
            <span className="text-gray-600 text-sm">Confidence: {Math.round(analysis.confidence * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Probability Bar Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Condition Probability</h3>
        <Bar data={barData} options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            title: { display: false },
          },
          scales: {
            y: { beginAtZero: true, max: 100, title: { display: true, text: '%' } },
          },
        }} />
      </div>

      {/* Symptom Severity Radar Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Symptom Severity</h3>
        <Radar data={radarData} options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            title: { display: false },
          },
          scales: {
            r: { min: 0, max: 10, ticks: { stepSize: 1 } },
          },
        }} />
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recommendations</h3>
        <ul className="space-y-2">
          {analysis.recommendations.map((rec, idx) => (
            <li key={idx} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">{rec.text}</span>
              {rec.forCondition && (
                <span className="ml-2 text-xs text-gray-500">({rec.forCondition})</span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* When to Seek Medical Care */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-amber-800 mb-2">When to Seek Medical Care</h3>
        <ul className="list-disc ml-6 text-amber-700 text-sm space-y-1">
          <li>If you experience emergency symptoms (chest pain, difficulty breathing, loss of consciousness, etc.)</li>
          <li>If your symptoms are severe, persistent, or worsening</li>
          <li>If you are unsure or concerned about your health</li>
        </ul>
        {analysis.requiresImmediateAttention && (
          <div className="mt-4 text-red-700 font-bold flex items-center gap-2 animate-pulse">
            <XCircle className="w-5 h-5 text-red-600" /> Immediate medical attention recommended!
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisResults; 