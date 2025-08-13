
// import type { RootState } from './redux/store'
// import { useSelector, useDispatch } from 'react-redux'
// import { decrement, increment } from './feacture/counter/counterSlice'

// export function App() {
//   const count = useSelector((state: RootState) => state.counter.value)
//   const dispatch = useDispatch()

//   return (
//     <div>
//       <div>
//         <button
//           aria-label="Increment value"
//           onClick={() => dispatch(increment())}
//         >
//           Increment
//         </button>
//         <span>{count}</span>
//         <button
//           aria-label="Decrement value"
//           onClick={() => dispatch(decrement())}
//         >
//           Decrement
//         </button>
//       </div>
//     </div>
//   )
// }
// export default App;




import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from './authSlice';
import { RootState } from './store';

const App: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  const handleLogin = () => {
    dispatch(login({ username, password }));  // login action dispatch then goto store.tsx
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm p-6 bg-white shadow-lg rounded-lg">
        <h1 className="text-2xl font-semibold text-center mb-6">Login</h1>
        {isAuthenticated ? ( 
          <div className="text-center">
            <h2 className='my-4 font-medium '>is Authenticated</h2>
            <h3 className="text-xl font-medium mb-4">Welcome, {username}!</h3>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 bg-red-500 text-white font-semibold rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        ) : (
          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mb-6 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleLogin}
              className="w-full px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600"
            >
              Login
            </button>
            
          </div>
        )}
        {!isAuthenticated && username && password && (
          <p className="mt-4 text-red-500 text-center">Invalid username or password. Please try again.</p>
        )}
      </div>
    </div>
  );
};

export default App;
