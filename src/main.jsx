import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Signup from './pages/auth/Signup.jsx'
import Login from './pages/auth/Login.jsx'
import Posts from './pages/posts/Posts.jsx'
import PostDetails from './pages/postDetails/PostDetails.jsx'
import CreatePost from './pages/createPost/CreatePost.jsx'
import EditPost from './pages/editPost/EditPost.jsx'

const router = createBrowserRouter([{
  path : "/",
  element : <App/>,
  children : [
    {
      index : true,
      element : <Posts/>
    },
    {
      path : "signup",
      element : <Signup/>
    }, {
      path : "login",
      element : <Login/>
    }, {
      path : "posts/:id",
      element : <PostDetails/>
    }, {
      path : "posts/create",
      element : <CreatePost/>
    }, {
      path : "posts/:id/edit",
      element : <EditPost/>
    }
  ]
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
