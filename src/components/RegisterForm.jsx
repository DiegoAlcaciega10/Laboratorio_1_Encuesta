const RegisterForm = () => {
  return (
    <form className="register-form" aria-label="Formulario de registro">

      <div className="field">
        <label htmlFor="register-name">Nombre</label>
        <input
          id="register-name"
          type="text"
          placeholder="Tu nombre completo"
        />
      </div>

      <div className="field">
        <label htmlFor="register-email">Correo</label>
        <input
          id="register-email"
          type="email"
          placeholder="correo@espe.edu.ec"
          aria-describedby="email-hint"
        />
        <span id="email-hint" className="field__hint">
          Usa tu correo institucional.
        </span>
      </div>

      <div className="field">
        <label htmlFor="register-career">Carrera</label>
        <input
          id="register-career"
          type="text"
          placeholder="Tu carrera"
        />
      </div>

      <button type="button" className="btn-primary">
        Comenzar encuesta
      </button>

    </form>
  );
};

export default RegisterForm;
