import React from 'react';
import type { AnalysisResult, ExtractedSymptom, ScoredCondition, Recommendation } from '../services/api';
import { AlertTriangle, CheckCircle, Info, XCircle, AlertCircle, UserCheck, HeartPulse, Brain, Activity } from 'lucide-react';

interface ResultsDisplayProps {
  analysis: AnalysisResult;
  onNewAnalysis: () => void;
}

const riskLevelConfig = {
  LOW: {
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    icon: CheckCircle,
    label: 'Low Risk',
    description: 'Minor symptoms, self-care recommended',
  },
  MEDIUM: {
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    icon: AlertCircle,
    label: 'Medium Risk',
    description: 'Moderate symptoms, consider medical consultation',
  },
  HIGH: {
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    icon: AlertTriangle,
    label: 'High Risk',
    description: 'Serious symptoms, seek medical attention',
  },
  EMERGENCY: {
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    icon: XCircle,
    label: 'EMERGENCY',
    description: 'Critical symptoms, call 911 immediately',
  },
};

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ analysis, onNewAnalysis }) => {
  const riskConfig = riskLevelConfig[analysis.riskAssessment.riskLevel];
  const RiskIcon = riskConfig.icon;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Risk Level Indicator */}
      <div className={`rounded-lg border-2 ${riskConfig.borderColor} ${riskConfig.bgColor} p-6`}>
        <div className="flex items-center space-x-4">
          <RiskIcon className={`w-8 h-8 ${riskConfig.color}`} />
          <div>
            <h2 className={`text-2xl font-bold ${riskConfig.color}`}>{riskConfig.label}</h2>
            <p className="text-gray-600">{riskConfig.description}</p>
            {analysis.requiresImmediateAttention && (
              <span className="inline-block mt-2 px-3 py-1 bg-red-600 text-white rounded-full text-xs font-semibold animate-pulse">
                Requires Immediate Attention
              </span>
            )}
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-4 text-sm text-gray-600">
          <span>Confidence: {Math.round(analysis.confidence * 100)}%</span>
          {analysis.riskAssessment.severity && (
            <span>Severity: {analysis.riskAssessment.severity}</span>
          )}
        </div>
      </div>

      {/* Extracted Symptoms */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-blue-500" /> Extracted Symptoms
        </h3>
        {analysis.extractedSymptoms.length === 0 ? (
          <p className="text-gray-500">No symptoms extracted from your description.</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {analysis.extractedSymptoms.map((sym, idx) => (
              <li key={idx} className="bg-blue-50 border border-blue-200 rounded px-3 py-1 text-sm text-blue-800">
                {sym.term}
                {sym.severity && <span className="ml-2 text-xs text-red-600">({sym.severity})</span>}
                {sym.duration && <span className="ml-2 text-xs text-gray-500">[{sym.duration}]</span>}
                {sym.bodyPart && <span className="ml-2 text-xs text-gray-700">[{sym.bodyPart}]</span>}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Possible Conditions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-500" /> Possible Conditions
        </h3>
        {analysis.possibleConditions.length === 0 ? (
          <p className="text-gray-500">No likely conditions found.</p>
        ) : (
          <div className="space-y-4">
            {analysis.possibleConditions.map((cond, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-800">{cond.name}</h4>
                  <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {Math.round(cond.probability * 100)}% probability
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  {cond.matchedSymptoms.map((sym, i) => (
                    <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {sym}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-gray-500">
                  Confidence: {Math.round(cond.confidence * 100)}%
                  {cond.demographicAdjustment && (
                    <span className="ml-2">(Demographic adj: +{Math.round(cond.demographicAdjustment * 100)}%)</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Risk Assessment Details */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-orange-500" /> Risk Assessment
        </h3>
        <div className="mb-2">
          <span className="font-medium">Emergency Keywords:</span>
          {analysis.riskAssessment.emergencyKeywords.length === 0 ? (
            <span className="ml-2 text-gray-500">None detected</span>
          ) : (
            <span className="ml-2 text-red-600 font-semibold">
              {analysis.riskAssessment.emergencyKeywords.join(', ')}
            </span>
          )}
        </div>
        <div>
          <span className="font-medium">Symptom Clusters:</span>
          <ul className="ml-4 list-disc text-gray-700">
            {analysis.riskAssessment.symptomClusters.map((cluster, idx) => (
              <li key={idx}>{cluster.join(', ')}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-green-500" /> Recommendations
        </h3>
        {analysis.recommendations.length === 0 ? (
          <p className="text-gray-500">No recommendations available.</p>
        ) : (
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
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={onNewAnalysis}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Start New Analysis
        </button>
        <button
          onClick={() => window.print()}
          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          Print Results
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay; 