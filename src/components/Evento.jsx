function Evento ({numero}){

    function meuEvento(){
        console.log(`é isso aí... funcionou'${numero}`)
    }

    return(
        <>
        <p>Clique para disparar um Evento:</p>
        <button onClick={meuEvento}>ATIVAR</button>
        
        </>
    )

}

export default Evento;