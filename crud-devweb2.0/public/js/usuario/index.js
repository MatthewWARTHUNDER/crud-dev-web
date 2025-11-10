document.addEventListener("DOMContentLoaded", () => {
    buscar();
});

const btnNovo = document.getElementById("novo");
if (btnNovo) {
    btnNovo.addEventListener("click", (e) => {
        window.location.href = 'novoUsuario.html';
    });
}


async function buscar() {
    try {
        const retorno = await fetch("../../php/handlers/usuario/usuarioGET.php");
        if (!retorno.ok) {
            throw new Error(`HTTP error! status: ${retorno.status}`);
        }

        // Clonamos a resposta para poder lê-la mais de uma vez se necessário
        const responseClone = retorno.clone();
        try {
            const resposta = await retorno.json();
            if (resposta.status === "ok") {
                preencherTabela(resposta.data);
            } else {
                console.error("Erro na resposta da API:", resposta.message);
                preencherTabela([]);
            }
        } catch (jsonError) {
            console.error("Falha ao parsear JSON:", jsonError);
            // Se o JSON falhar, lemos a resposta como texto para ver o que o servidor enviou
            const errorText = await responseClone.text();
            console.error("Resposta recebida do servidor:", errorText);
            alert("Ocorreu um erro ao buscar os dados. Verifique o console para mais detalhes.");
            preencherTabela([]);
        }
    } catch (error) {
        console.error("Falha ao buscar usuários:", error);
        preencherTabela([]);
    }
}

function preencherTabela(tabela) {
    const tbody = document.getElementById('listaUsuarios');
    let tbodyHtml = '';

    if (tabela && tabela.length > 0) {
        for (const item of tabela) {
            // A data de cadastro pode ser nula, então verificamos antes de formatar
            const dataFormatada = item.data_cadastro ?
                new Date(item.data_cadastro).toLocaleDateString('pt-BR') :
                'Não disponível';

            tbodyHtml += `
                <tr>
                    <td>${item.id_usuario}</td>
                    <td>${item.nome}</td>
                    <td>${item.email}</td>
                    <td>${item.telefone || 'N/A'}</td>
                    <td>${dataFormatada}</td>
                    <td class="text-center">${item.tipo_perfil}</td>
                    <td class="text-center">
                        <a class="btn btn-sm btn-outline-primary me-2" href="atualizarUsuario.html?id=${item.id_usuario}">Alterar</a>
                        <button class="btn btn-sm btn-outline-danger" onclick="excluir(${item.id_usuario})">Excluir</button>
                    </td>
                </tr>`;
        }
    } else {
        tbodyHtml = `<tr><td colspan="7" class="text-center">Nenhum usuário encontrado.</td></tr>`;
    }

    if (tbody) {
        tbody.innerHTML = tbodyHtml;
    }
}

async function excluir(id) {
    if (confirm(`Tem certeza que deseja excluir o usuário com ID ${id}?`)) {
        try {
            const formData = new FormData();
            formData.append('id', id);

            const retorno = await fetch("../../php/handlers/usuario/usuarioExcluir.php", {
                method: "POST",
                body: formData
            });

            const resposta = await retorno.json();

            if (resposta.status === "ok") {
                alert("Usuário excluído com sucesso!");
                buscar(); 
            } else {
                alert(`Erro ao excluir usuário: ${resposta.message}`);
            }
        } catch (error) {
            console.error("Falha ao excluir usuário:", error);
            alert("Ocorreu um erro de comunicação ao tentar excluir o usuário.");
        }
    }
}