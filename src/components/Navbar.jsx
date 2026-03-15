function Navbar({ search, setSearch }) {
  return (
    <div className="navbar">
      <h1>Food Ordering System</h1>

      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default Navbar;