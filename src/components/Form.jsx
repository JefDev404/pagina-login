import {useState} from "react";

function Form() {

  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

    function cadastrarUsuario(event) {

        event.preventDefaut();
   
        console.log ("email:", name);
        console.log ("senha:", password);
        console.log('CADASTAR USUARIO')

    }

  

    return (

        <>
            <h2>CADASTRO</h2>
            <form onSubmit={cadastrarUsuario}>
                <div >
                    <label htmlFor="Email">E-mail</label>
                    <input 
                         type="email"
                         id="email" 
                         name="email"
                         placeholder="e-mail" 
                         value={name}
                         onChange={(event) => setName (event.target.value)}
                     />
                </div>

                <div>
                    <label htmlFor="password">Senha</label>
                    <input 
                         type="password" 
                         id="password" 
                         name="password"
                         placeholder="Didite sua Senha:"
                        onChange={(event) => setPassword (event.target.value)}
                     />
                </div>

                <div>
                    <input type="submit" value="Cadastar" />
                </div>


            </form >

        </>

    );
}

export default Form;