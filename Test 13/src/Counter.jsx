const Counter = ({ title, count, onIncrement, onDecrement }) => {
  return (
    <div>
      <h2>{title}: {count}</h2>

      <button onClick={onDecrement} disabled={count===0}>- {title}</button>

      <button onClick={onIncrement} >+ {title}</button>
    </div>
  );
};

export default Counter;