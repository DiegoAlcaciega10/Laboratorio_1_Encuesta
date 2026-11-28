const AdminQuestionForm = () => {
  return (
    <form className="admin-form" aria-label="Formulario de administración">

      <div className="field">
        <label htmlFor="admin-text">Texto de la pregunta</label>
        <input
          id="admin-text"
          type="text"
          placeholder="Escribe la pregunta…"
        />
      </div>

      <div className="field">
        <label htmlFor="admin-type">Tipo</label>
        <select id="admin-type">
          <option value="single">Selección única</option>
          <option value="text">Texto libre</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="admin-options">
          Opciones <span className="field__hint">(una por línea)</span>
        </label>
        <textarea
          id="admin-options"
          rows={4}
          placeholder={"Opción A\nOpción B\nOpción C"}
        />
      </div>

      <div className="field field--checkbox">
        <label htmlFor="admin-required">
          <input id="admin-required" type="checkbox" />
          Pregunta obligatoria
        </label>
      </div>

      <button type="button" className="btn-primary">
        Agregar pregunta
      </button>

    </form>
  );
};

export default AdminQuestionForm;
