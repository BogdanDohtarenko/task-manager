import './Header.css';

const Header = ({ title, taskCount }) => {
  return (
    <header className="header">
      <h1>{title}</h1>
      <div className="task-stats">
        <span>Всего задач: {taskCount}</span>
      </div>
    </header>
  );
};

export default Header;