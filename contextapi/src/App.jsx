import './App.css'
import Login from './assets/components/login'
import Profile from './assets/components/profile/profile'
import { UserContextProvider } from './assets/contextmain/context'

function App() {
  return (
    <UserContextProvider>
      <h1>Hello World</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
