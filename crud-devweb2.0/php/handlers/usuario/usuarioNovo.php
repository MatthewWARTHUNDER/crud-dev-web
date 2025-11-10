<?php
    include_once('../../includes/conexao.php');

    $retorno = [
        'status'    => '',
        'mensagem'  => '',
        'data'      => []
    ];

    // Coleta dos campos vindos do front
    $nome_completo = $_POST['nome_completo'];
    $email = $_POST['email'];
    $senha = password_hash($_POST['senha']);
    $telefone = $_POST['telefone'];
    $tipo_perfil = $_POST['tipo_perfil'];
        
    // Inserção no banco (data_cadastro = NOW())
    $stmt = $conexao->prepare("INSERT INTO USUARIO (nome_completo, email, senha, telefone, data_cadastro, tipo_perfil) VALUES (?,?,?,?,NOW(),?)");
    if(!$stmt){
        $retorno = [
            'status' => 'nok',
            'mensagem' => 'Erro ao preparar a query',
            'data' => []
        ];
        header("Content-type:application/json;charset:utf-8");
        echo json_encode($retorno);
        $conexao->close();
        exit;
    }

    $stmt->bind_param("sssss", $nome_completo, $email, $senha, $telefone, $tipo_perfil);
    $stmt->execute();

    if($stmt->affected_rows > 0){
        $retorno = [
            'status' => 'ok',
            'mensagem' => 'Usuário inserido com sucesso',
            'data' => ['id' => $stmt->insert_id]
        ];
    }else{
        $retorno = [
            'status' => 'nok',
            'mensagem' => 'Falha ao inserir usuário',
            'data' => []
        ];
    }

    $stmt->close();
    $conexao->close();

    header("Content-type:application/json;charset:utf-8");
    echo json_encode($retorno);
