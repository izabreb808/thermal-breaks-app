import type { ThermalBreak } from '../types/rail';

type ResultsTableProps = {
  results: ThermalBreak[];
};

export const ResultsTable = ({ results }: ResultsTableProps) => {
  return (
    <section className="panel">
      <h2>Results</h2>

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
    </section>
  );
};
