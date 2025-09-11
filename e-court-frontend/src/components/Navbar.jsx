import { Link } from 'react-router-dom';

const Navbar = ({ user }) => {
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('username'); 
    window.location.href = '/';
  };

  // username from localStorage
  const username = localStorage.getItem('username');

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/search-database">Case Database</Link>
        <Link to="/court-schedule">Court Schedule</Link> 
        {user?.role === 'general' && <Link to="/faq/ask">Ask Question</Link>}
        {user?.role === 'admin' && <Link to="/dashboard/admin">Admin Panel</Link>}
      </div>
      <div>
        {user ? (
          <>
            <span className="mr-4 text-green-300">Hello, {username || user.name || "User"} !</span>
            <button onClick={handleLogout} className="text-red-400">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="mr-4">
              Login
            </Link>
            <Link to="/register"> Sign up </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;