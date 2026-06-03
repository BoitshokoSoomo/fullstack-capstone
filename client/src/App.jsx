import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "./api";
import GiftList from "./components/GiftList";
import GiftDetail from "./pages/GiftDetail";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";

const views = {
  home: "home",
  register: "register",
  login: "login",
  profile: "profile"
};

export default function App() {
  const [view, setView] = useState(views.home);
  const [selectedGift, setSelectedGift] = useState(null);
  const [gifts, setGifts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [userSession, setUserSession] = useState(() => {
    const saved = window.localStorage.getItem("giftlink-session");
    return saved ? JSON.parse(saved) : null;
  });

  const categories = useMemo(() => [...new Set(gifts.map((gift) => gift.category))].sort(), [gifts]);

  useEffect(() => {
    loadGifts();
  }, []);

  async function loadGifts() {
    const data = await apiFetch("/gifts");
    setGifts(data);
  }

  async function runSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    const data = await apiFetch(`/search?${params.toString()}`);
    setGifts(data);
  }

  function handleSession(session) {
    setUserSession(session);
    window.localStorage.setItem("giftlink-session", JSON.stringify(session));
    setView(views.home);
  }

  function logout() {
    setUserSession(null);
    window.localStorage.removeItem("giftlink-session");
    setView(views.home);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => { setSelectedGift(null); setView(views.home); }}>
          GiftLink
        </button>
        <nav>
          <button onClick={() => setView(views.home)}>Browse</button>
          {userSession ? (
            <>
              <button onClick={() => setView(views.profile)}>Profile</button>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => setView(views.login)}>Login</button>
              <button className="primary" onClick={() => setView(views.register)}>Get Started</button>
            </>
          )}
        </nav>
      </header>

      {view === views.home && !selectedGift && (
        <main>
          <section className="hero">
            <div>
              <h1>GiftLink</h1>
              <p>Share household items, find free essentials, and keep useful goods in circulation.</p>
              <button className="primary large" onClick={() => setView(views.register)}>Get Started</button>
            </div>
          </section>

          <section className="content">
            <form className="searchbar" onSubmit={runSearch}>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search furniture, books, appliances..."
              />
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <button className="primary" type="submit">Search</button>
            </form>
            <GiftList gifts={gifts} onSelect={setSelectedGift} />
          </section>
        </main>
      )}

      {view === views.home && selectedGift && (
        <GiftDetail giftId={selectedGift._id} onBack={() => setSelectedGift(null)} />
      )}

      {view === views.register && <RegisterPage onRegistered={handleSession} />}
      {view === views.login && <LoginPage onLoggedIn={handleSession} token={userSession?.token} />}
      {view === views.profile && userSession && (
        <ProfilePage session={userSession} onUpdated={handleSession} />
      )}
    </div>
  );
}
