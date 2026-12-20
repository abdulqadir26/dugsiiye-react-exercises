//useEffects malahan
import { useState } from "react";

const App = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
//   const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (username.trim() === "") {
      setError("Please enter a GitHub username");
      setUser(null);
      return;
    }
    // setLocation("")
    setLoading(true);
    setError("");
    setUser(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username.trim()}`
      );

      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();

      setUser(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>GitHub User Search</h1>

      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>

      {loading && <h3>Loading...</h3>}

      {error && <p>{error}</p>}

      {user && (
        <div>
          <img
            src={user.avatar_url}
            alt={user.login}
            width="100"
          />

          <h2>{user.name || user.login}</h2>

          <p>Username: {user.login}</p>
          {/* <p>Location: {user.location}</p> */}

          <p>Followers: {user.followers}</p>

          <p>Following: {user.following}</p>

          <p>Public Repositories: {user.public_repos}</p>

          <a href={user.html_url} target="_blank" rel="noreferrer">
            View GitHub Profile
          </a>
        </div>
      )}
    </div>
  );
};

export default App;