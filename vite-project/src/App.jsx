import React, { useEffect, useState, useReducer } from "react";
import "./App.css";

const initialFavState = { favorites: [] };

function favReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_FAVORITE":
      return state.favorites.includes(action.payload)
        ? { favorites: state.favorites.filter(id => id !== action.payload) }
        : { favorites: [...state.favorites, action.payload] };

    default:
      return state;
  }
}

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [state, dispatch] = useReducer(favReducer, initialFavState);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) throw new Error("Failed to load users");
      const data = await res.json();
      setUsers(data);
    } catch (e) {
      setError("Error loading users ");
    }
    setLoading(false);
  };

  const fetchPosts = async (user) => {
    setSelectedUser(user);
    setLoading(true);
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
      );
      if (!res.ok) throw new Error("Failed to load posts");
      const data = await res.json();
      setPosts(data);
    } catch (e) {
      setError("Error loading posts");
    }
    setLoading(false);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = (id) => {
    dispatch({ type: "TOGGLE_FAVORITE", payload: id });
  };

  return (
    <div className="container">
      <h1>User Explorer</h1>

      <input
        type="text"
        placeholder="Search users..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <div className="loader"></div>}
      {error && <p className="error">{error}</p>}

      <div className="content">
        <div className="user-list">
          <h2>Users</h2>

          {filteredUsers.map((user) => (
            <div key={user.id} className="user-card">
              <span onClick={() => fetchPosts(user)}>
                {user.name} ({user.email})
              </span>

              <button
                className={`fav-btn ${
                  state.favorites.includes(user.id) ? "active" : ""
                }`}
                onClick={() => toggleFavorite(user.id)}
              >
                ★
              </button>
            </div>
          ))}
        </div>

        <div className="posts">
          {selectedUser && (
            <>
              <h2>Posts by {selectedUser.name}</h2>
              {posts.map((p) => (
                <div key={p.id} className="post-card">
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

//Used the useState for fetching the users,posts,typing in search bar,selecting the user,showing the loading spinner.
//Used the useReducer for managing the favorite users functionality.
//Used the useEffect to handle side effects like API fetching.
//Separate API Calls Per User 
//Favorite Users Feature (⭐)
//Clean Two-Panel Layout