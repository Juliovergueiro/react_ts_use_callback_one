import { useCallback, useState } from 'react';

import { shuffle } from './shuffle';

import Search from './search';

import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'

const allUsers = [
  'john',
  'alex',
  'george',
  'simon',
  'james',
];

interface DemoProps {}

export default function Demo({}: DemoProps) {

const [users, setUsers] = useState(allUsers);

const handleSearch = useCallback((text: string) => {
const filteredUsers = allUsers.filter((user) => user.includes(text));

setUsers(filteredUsers);
}, [users])

return (
  <div className="tutorial">
    <div className="align-center mb-2 flex">
      <button onClick={() => setUsers(shuffle(allUsers))}>
        Shuffle
      </button>

      <Search onChange={handleSearch} />
    </div>
    <ul>
      {users.map((user) => (
        <li key={user}>{user}</li>
      ))}
    </ul>
  </div>
)
}

createRoot(document.getElementById('root')!).render(
  <Demo />
)