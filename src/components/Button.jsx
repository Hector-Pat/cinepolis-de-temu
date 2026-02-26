export default function Button({ text, onClick, variant = 'secondary' }) {
  return (
    <button type="button" className={`btn btn--${variant}`} onClick={onClick}>
      {text}
    </button>
  );
}