import type { ChangeEvent } from 'react';

type InputPanelProps = {
  jsonInput: string;
  onJsonInputChange: (value: string) => void;
  onCalculate: () => void;
  error: string;
};

export const InputPanel = ({
  jsonInput,
  onJsonInputChange,
  onCalculate,
  error,
}: InputPanelProps) => {
  return (
    <section className="panel">
      <h2>Input Data</h2>

      <textarea
        value={jsonInput}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
          onJsonInputChange(event.target.value)
        }
      />

      <button onClick={onCalculate}>Calculate</button>

      {error && <p className="error">{error}</p>}
    </section>
  );
};
