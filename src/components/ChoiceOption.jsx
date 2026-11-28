const ChoiceOption = ({ questionId, option }) => {
  return (
    <label className="choice-option">
      <input
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
      />
      {option.label}
    </label>
  );
};

export default ChoiceOption;