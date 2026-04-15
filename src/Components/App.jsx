import { useState } from "react";

function App() {
  const [input , setInput] = useState(true)

  return <div className='container my-3 stack'>
    <Checkbox 
      checked={input}
      onChange={setInput}
      id='titleshow'
      label='Afficher le texte'
    />
    {input && <EditTitle/>}
  </div>
}

function EditTitle(){
  
  const [title ,setTitle] = useState('')
  const [firstName , setFirstName] = useState('')

  return <div>
    <input 

    placeholder="Modifier le titre"
    value={title}
    onChange={setTitle}
    />
    <input 
  
    placeholder="Modifier le titre"
    value={firstName}
    onChange={setFirstName}
    />
  
  </div>
}

export default App
