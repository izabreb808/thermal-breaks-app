import { useState } from 'react';
import { InputPanel, ResultsTable } from './components';
import { INPUT_DATA } from './data/inputData';
import { findThermalBreaks } from './utils';
import type { Segment } from './types/rail';
import './App.css';

const App = () => {
  const [jsonInput, setJsonInput] = useState(
    JSON.stringify(INPUT_DATA, null, 2)
  );
  const [results, setResults] = useState(
    findThermalBreaks(INPUT_DATA)
  );
  const [error, setError] = useState('');

  const handleCalculate = () => {
    try {
      const parsedData = JSON.parse(jsonInput) as Segment[];
      setResults(findThermalBreaks(parsedData));
      setError('');
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Invalid input. Paste an array of segment objects in JSON format.'
      );
      setResults([]);
    }
  };

  return (
    <div className="app">
      <h1>Thermal Break Calculator</h1>

      <div className="content">
        <InputPanel
          jsonInput={jsonInput}
          onJsonInputChange={setJsonInput}
          onCalculate={handleCalculate}
          error={error}
        />

        <ResultsTable results={results} />
      </div>
    </div>
  );
};

export default App;
