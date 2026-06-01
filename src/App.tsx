import { useState } from 'react';
import { InputPanel, ResultsTable } from './components';
import { INPUT_DATA } from './data/inputData';
import { findThermalBreaks } from './utils';
import { parseInputData } from './utils';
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
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = () => {
    const MIN_LOADING_MS = 200;
    const start = performance.now();

    setIsLoading(true);
    setError('');

    setTimeout(() => {
      try {
        const parsedData = parseInputData<Segment[]>(jsonInput);
        setResults(findThermalBreaks(parsedData));
        setError('');
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : 'Invalid input. Paste an array of segment objects in JSON or JavaScript object literal format.'
        );
        setResults([]);
      } finally {
        const elapsed = performance.now() - start;
        const remaining = Math.max(0, MIN_LOADING_MS - elapsed);
        setTimeout(() => setIsLoading(false), remaining);
      }
    }, 16);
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

        <ResultsTable results={results} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default App;
