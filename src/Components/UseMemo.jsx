import { useId, useMemo, useState } from "react";
import Input from "./Input";

function UseMemo() {
  const [firstName , setFirstName] = useState('John')
  const [password , setPassword] = useState('MotDePasse')
  const security = useMemo( () =>{
    return passwordSecurity(password)
  }, [password])

  
    const id = useId()
  return <div className="container my-3 vstack gap-2">
    <label></label>
    <Input 
    label="Nom d'utilisateur"
    onChange = {setFirstName}
    value={firstName}
    />
    <div>
    <Input 
    label="Password"
    type ="password"
    onChange={setPassword}
    value={password}
    />
    Sécurité : {security}
    </div>
  </div>
}


function passwordSecurity(password){

// Fausse lenteur 

let startTime = performance.now()
while(performance.now() - startTime < 200){
}

  if(password.length < 3 ){
    return 'Faible'
  }else if (password.length < 6){
    return 'Moyen'
  }else{
    return 'Fort'
  }
}
export default UseMemo
