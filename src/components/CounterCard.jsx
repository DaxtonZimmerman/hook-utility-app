import useCounter from "../hooks/useCounter.js";

export default function CounterCard() {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <section className="card" aria-labelledby="counter-heading">
      <h2 id="counter-heading">Completed actions</h2>
      <p className="count" role="status">
        {count}
      </p>
      <p>One more thing done.</p>
      <div className="buttons">
        <button type="button" onClick={increment}>
          Add completed action
        </button>
        <button
          className="secondary"
          type="button"
          onClick={decrement}
          disabled={count === 0}
        >
          Undo one
        </button>
        <button
          className="secondary"
          type="button"
          onClick={reset}
          disabled={count === 0}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
