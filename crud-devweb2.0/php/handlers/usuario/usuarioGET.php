<?php
    include_once('../../includes/conexao.php');

    $retorno = [
        'status'    => '',
        'mensagem'  => '',
        'data'      => []
    ];

    if(isset($_GET['id'])){
        // Buscar por ID específico
        $stmt = $conexao->prepare("SELECT id_usuario, nome_completo, email, telefone, data_cadastro, tipo_perfil FROM USUARIO WHERE id_usuario = ?");
        $stmt->bind_param("i", $_GET['id']);
    }else{
        // Listar todos
        $stmt = $conexao->prepare("SELECT id_usuario, nome_completo, email, telefone, data_cadastro, tipo_perfil FROM USUARIO");
    }

    $stmt->execute();
    $resultado = $stmt->get_result();

    $tabela = [];
    if($resultado && $resultado->num_rows > 0){
        while($linha = $resultado->fetch_assoc()){
            $tabela[] = $linha;
        }
        $retorno = [
            'status' => 'ok',
            'mensagem' => 'Sucesso, consulta efetuada.',
            'data' => $tabela
        ];
    }else{
        $retorno = [
            'status' => 'nok',
            'mensagem' => 'Não há registros',
            'data' => []
        ];
    }

    $stmt->close();
    $conexao->close();

    header("Content-type:application/json;charset:utf-8");
    echo json_encode($retorno);
