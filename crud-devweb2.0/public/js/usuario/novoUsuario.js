document.getElementById("Enviar").addEventListener("click", () => {
    novo();
})


async function novo(){
    var nome    = document.getElementById("id_avaliador").value;
    var email   = document.getElementById("id_avaliado").value;
    var senha   = document.getElementById("id_parceria").value;
    var tipo    = document.getElementById("nota").value;


    const fd = new FormData();
    fd.append("nome", nome);
    fd.append("email", email);
    fd.append("senha", senha);
    fd.append("tipo", tipo);


    const retorno = await fetch("../../php/handlers/avaliacao/novoUsuario.php", {
        method: 'POST',
        body: fd
    });
    const resposta = await retorno.json();

    if(resposta.status == "ok"){
        alert("SUCESSO: " + resposta.mensagem);
        window.location.href = "index.html";
    }else{
        alert("ERRO: " + resposta.mensagem);
    }
}