import { CheckSquare } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <CheckSquare size={30} />
        <h1>Task Manager</h1>
      </div>
      <p>Organize your work and achieve your goals.</p>
    </header>
  );
}

export default Header;