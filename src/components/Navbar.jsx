import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="navbar">
    <Link to="/">Home</Link>
    <Link to="/projects">Projects</Link>
    <Link to="/hobbies">Hobby</Link>
  </nav>
);

export default Navbar;