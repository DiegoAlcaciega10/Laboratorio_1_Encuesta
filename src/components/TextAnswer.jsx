const TextAnswer = ({ questionId }) => {
  const handleChange = (e) => {
    console.log('Texto cambiado:', questionId, e.target.value);
  };

  return (
    <label className="text-answer" htmlFor={`answer-${questionId}`}>
      <span className="text-answer__label">Tu respuesta</span>
      <textarea
        id={`answer-${questionId}`}
        className="text-answer__input"
        rows={4}
        placeholder="Escribe tu respuesta aquí…"
        onChange={handleChange}
      />
    </label>
  );
};

export default TextAnswer;
