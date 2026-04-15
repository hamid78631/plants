/**
 * 
 * @param {boolean} initial 
 */
// import { Input } from "./Input"
// import { useIncrement } from "./hooks/useIncrement"
// import { useDocument } from "./hooks/useDocument"
// import { useState } from "react"
import { useFetch } from "./hooks/useFetch"

function App() {
  const {loading , data , errors} = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
 return <div className="container my-2">
   {loading && <div className="spinner-border" role='status'>
    <span className="visually-hidden">Chargement...</span>
    </div>}
   {errors && <div className='alert alert-danger'>{errors.toString()}</div>}
   {data && <div>
    
    <ul> 
      {data.map( (post) => (
        <li key={post.id}> {post.title}</li>
      ))}
    </ul>
    </div>}
 </div>
}

export default App
