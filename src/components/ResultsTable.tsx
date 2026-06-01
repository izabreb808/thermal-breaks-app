import type { ThermalBreak } from '../types/rail';

type ResultsTableProps = {
  results: ThermalBreak[];
  isLoading: boolean;
};

export const ResultsTable = ({ results, isLoading }: ResultsTableProps) => {
  return (
    <section className="panel results-panel">
      <h2>Results</h2>

      <div className="results-content">
        {results.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>X</th>
                <th>Y</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result, index) => (
                <tr key={index}>
                  <td>{result.x}</td>
                  <td>{result.y}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No thermal breaks found.</p>
        )}

        {isLoading && (
          <div className="results-loading">
            <div className="spinner" />
            <span>Loading results...</span>
          </div>
        )}
      </div>
    </section>
  );
};
