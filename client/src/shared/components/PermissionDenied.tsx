import { Link } from "react-router-dom";

const PermissionDenied = () => {
  window.history.pushState({}, "", "/permission-denied");
  
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    color: '#999',
    padding: '20px',
    textAlign: 'center' as const,
  };

  const titleStyle = {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#bbb',
  };

  const messageStyle = {
    fontSize: '1.2rem',
    marginBottom: '2rem',
    color: '#aaa',
  };

  const linkStyle = {
    color: '#888',
    textDecoration: 'none',
    padding: '10px 20px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    backgroundColor: '#fff',
    transition: 'all 0.3s ease',
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Access Denied</h1>
      <p style={messageStyle}>
        You don't have permission to access this resource.
      </p>
      <Link 
        to="/" 
        style={linkStyle}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = '#f9f9f9';
          e.currentTarget.style.borderColor = '#ccc';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = '#fff';
          e.currentTarget.style.borderColor = '#ddd';
        }}
      >
        Go back to Home
      </Link>
    </div>
  );
};

export default PermissionDenied;