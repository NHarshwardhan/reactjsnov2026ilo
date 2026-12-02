import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const login = (name) => setUser({ name, role: 'trainer' });
    const logout = () => setUser(null);
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};


const Navbar = () => {
    const { user, login, logout } = useContext(AuthContext);
    return (
        <nav style={{ padding: 8, background: '#eef' }}>
            {user ? (
                <>
                    <span>Hi, {user.name} </span>
                    <button onClick={logout}>Logout</button>
                </>
            ) : (
                <button onClick={() => login('Asha')}>Login</button>
            )}
        </nav>
    );
}; 

const AdminPanel = () => {
    const { user } = useContext(AuthContext);
    
    if (!user) return <p>Please log in to see the admin panel.</p>;
    return <p>Admin panel for {user.name} (role: {user.role})</p>;
};


const Lab07 = () => (
    <AuthProvider>
        <Navbar />
        <AdminPanel />
    </AuthProvider>
);

export default Lab07;