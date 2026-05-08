function AuthTabs({ page, setPage }) {
  const base = {
    flex: 1,
    padding: '12px',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: 700
  };

  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }} role="tablist" aria-label="Authentication options">
      <button
        type="button"
        onClick={() => setPage('login')}
        role="tab"
        aria-selected={page === 'login'}
        style={{
          ...base,
          background: page === 'login' ? 'linear-gradient(135deg, #d4af37, #b58c1d)' : 'transparent',
          color: page === 'login' ? '#111' : '#f3f4f6',
          border: page === 'login' ? 'none' : '1px solid rgba(255,255,255,0.06)'
        }}
      >
        Sign In
      </button>

      <button
        type="button"
        onClick={() => setPage('register')}
        role="tab"
        aria-selected={page === 'register'}
        style={{
          ...base,
          background: page === 'register' ? 'linear-gradient(135deg, #d4af37, #b58c1d)' : 'transparent',
          color: page === 'register' ? '#111' : '#f3f4f6',
          border: page === 'register' ? 'none' : '1px solid rgba(255,255,255,0.06)'
        }}
      >
        Create Account
      </button>
    </div>
  );
}

export default AuthTabs;