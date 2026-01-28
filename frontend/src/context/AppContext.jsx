import { createContext, useContext, useState } from 'react';
//Dummy DATA AND CONTEXT FOR APP
const AppContext = createContext();

export function AppProvider({ children }) {
    // Mock User State
    const [user, setUser] = useState(null); // { name: 'John Doe', role: 'EMPLOYEE' | 'MANAGER' | 'ADMIN' }

    // Mock Data
    const [orders, setOrders] = useState([
        { id: '101', supplier: 'SORSYNC', date: '2023-12-01', amount: 1200, status: 'Completed' },
        { id: '102', supplier: 'ADS GROUP', date: '2023-12-05', amount: 500, status: 'Processing' },
        { id: '103', supplier: 'Soylent Corp', date: '2023-12-07', amount: 3200, status: 'Completed' },
    ]);

    const [requests, setRequests] = useState([
        { id: 'PR-001', supplier: 'IRSO GROUP', date: '2023-12-09', amount: 1500, status: 'Pending', requester: 'John Employee' },
        { id: 'PR-002', supplier: 'BANNA GROUP', date: '2023-12-10', amount: 8000, status: 'Approved', requester: 'John Employee' },
    ]);

    // Mock User Database (Dynamic State)
    const [allUsers, setAllUsers] = useState([
        { id: 1, username: 'temp', password: '1234', role: 'EMPLOYEE', name: 'Shubham' },
        { id: 2, username: 'admin', password: 'admin', role: 'MANAGER', name: 'Abhinav' },
        { id: 3, username: 'root', password: 'root', role: 'ADMIN', name: 'Admin User' }
    ]);

    // Actions
    const login = (username, password) => {
        const foundUser = allUsers.find(u => u.username === username && u.password === password);

        if (foundUser) {
            setUser({ name: foundUser.name, role: foundUser.role });
            return true;
        }
        return false;
    };

    const logout = () => setUser(null);

    const addUser = (userData) => {
        const newUser = {
            id: allUsers.length + 1,
            ...userData
        };
        setAllUsers([...allUsers, newUser]);
    };

    const createRequest = (data) => {
        const newRequest = {
            id: `PR-${Math.floor(Math.random() * 1000)}`,
            date: new Date().toISOString().split('T')[0],
            status: 'Pending',
            requester: user?.name,
            ...data
        };
        setRequests([newRequest, ...requests]);
    };

    const approveRequest = (requestId) => {
        const request = requests.find(r => r.id === requestId);
        if (!request) return;

        // Update request status
        setRequests(requests.map(r => r.id === requestId ? { ...r, status: 'Approved' } : r));

        // Create Purchase Order
        const newOrder = {
            id: `PO-${Math.floor(Math.random() * 1000)}`,
            supplier: request.supplier,
            date: new Date().toISOString().split('T')[0],
            amount: request.amount,
            status: 'Processing'
        };
        setOrders([newOrder, ...orders]);
    };

    const rejectRequest = (requestId) => {
        setRequests(requests.map(r => r.id === requestId ? { ...r, status: 'Rejected' } : r));
    };

    const updateUser = (data) => {
        setUser({ ...user, ...data });
    };

    return (
        <AppContext.Provider value={{ user, allUsers, orders, requests, login, logout, createRequest, approveRequest, rejectRequest, updateUser, addUser }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}
