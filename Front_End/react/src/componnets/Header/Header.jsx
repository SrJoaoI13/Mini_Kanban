import miniKanbanLogo from "../../assets/Mini_Kanban_.png";

function Header({ onCreateTask }) {
  return (
    <header className="header">
      <div className="header__brand">
        <h1 className="header__title">
          <img
            src={miniKanbanLogo}
            alt="Mini Kanban Logo"
            className="header__logo"
          />
        </h1>
      </div>

      <button
        type="button"
        className="header__button"
        onClick={onCreateTask}
      >
        + Nova tarefa
      </button>
    </header>
  );
}

export default Header;