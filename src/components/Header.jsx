const Header = ({ answered, total }) => {
  return (
    <header className="site-header">
      <h1>Encuesta de la clase</h1>
      <p aria-live="polite">
        Respondiste {answered} de {total} preguntas
      </p>
    </header>
  );
};

export default Header;
