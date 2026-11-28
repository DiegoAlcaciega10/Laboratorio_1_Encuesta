const TextAnswer = ({ questionId }) => {
  return (
    <label className="text-answer" htmlFor={`answer-${questionId}`}>
      <span className="text-answer__label">Tu respuesta</span>
      <textarea
        id={`answer-${questionId}`}
        className="text-answer__input"
        rows={4}
        placeholder="Escribe tu respuesta aquí…"
      />
    </label>
  );
};

export default TextAnswer;
