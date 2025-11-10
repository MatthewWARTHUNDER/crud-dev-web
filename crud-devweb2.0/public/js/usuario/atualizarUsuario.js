document.addEventListener("DOMContentLoaded", () => {
    const url = new URLSearchParams(window.location.search)
    const id = url.get("id");
    if (!id) {
        alert("ID não informado");
        window.location.href = "index.html";
        return;
    } 
    buscar(id);
})


async function buscar(id){
    const retorno = await fetch(`../../php/handlers/usuario/usuarioBuscar.php?id=${id}`
    );

    const resposta = await retorno.json();

    if(resposta.status === "ok" && resposta.data.length){
        const r = resposta.data[0];
        document.getElementById("id").value = r.id;
        document.getElementById("nome").value = r.nome;
        document.getElementById("email").value = r.email;
        document.getElementById("senha").value = r.senha;
        document.getElementsById("tipo_perfil").value = r.tipo_perfil;

    }
}


async function alterar(id){
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const tipo_perfil = document.getElementById("tipo_perfil").value;


    const fd = new FormData();
    fd.append("id", id);
    fd.append("nome", nome);
    fd.append("email", email);
    fd.append("senha", senha);
    fd.append("tipo_perfil", tipo_perfil);

    const retorno = await fetch (
        "../../php/handlers/usuario/usuarioAlterar.php",
    {
        method: "POST",
        body: fd
    });

    const resposta = await retorno.json();

    if(resposta.status === "ok"){
        alert("SUCESSO:" + resposta.mensagem)
    } else{
        alert("ERRO:" + resposta.mensagem)
    }
}