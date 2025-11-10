<?php
    include_once('../../includes/conexao.php');

    $retorno = [
        'status'    => '',
        'mensagem'  => '',
        'data'      => []
    ];

    // Verifica se o ID foi informado e é numérico
    if(!isset($_GET['id']) || !is_numeric($_GET['id'])){
        $retorno = [
            'status' => 'nok',
            'mensagem' => 'Parâmetro id é obrigatório e deve ser numérico para alteração.',
            'data' => []
        ];
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode($retorno);
        exit;
    }

    $id = (int) $_GET['id'];

    // Campos que podem ser atualizados
    $campos_permitidos = ['nome_completo', 'email', 'senha', 'telefone', 'tipo_perfil'];
    
    $campos_para_atualizar = [];
    $valores = [];
    $tipos = '';

    // Monta a query dinamicamente com os campos recebidos via POST
    foreach ($campos_permitidos as $campo) {
        if (isset($_POST[$campo]) && !empty($_POST[$campo])) {
            $campos_para_atualizar[] = "{$campo} = ?";
            
            // Se o campo for a senha, aplica o hash
            if ($campo === 'senha') {
                $valores[] = password_hash($_POST[$campo], PASSWORD_DEFAULT);
            } else {
                $valores[] = $_POST[$campo];
            }
            $tipos .= 's'; // Assumindo que todos os campos são strings para o bind_param
        }
    }

    // Se nenhum campo foi enviado, não há o que fazer
    if (empty($campos_para_atualizar)) {
        $retorno = [
            'status' => 'nok',
            'mensagem' => 'Nenhum campo para atualizar foi fornecido.',
            'data' => []
        ];
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode($retorno);
        exit;
    }

    // Adiciona o ID ao final dos valores e seu tipo
    $valores[] = $id;
    $tipos .= 'i';

    // Prepara e executa a atualização no banco de dados
    $sql = "UPDATE USUARIO SET " . implode(', ', $campos_para_atualizar) . " WHERE id_usuario = ?";
    $stmt = $conexao->prepare($sql);
    $stmt->bind_param($tipos, ...$valores);
    $stmt->execute();

    if($stmt->affected_rows > 0){
        $retorno = [
            'status'    => 'ok',
            'mensagem'  => 'Usuário alterado com sucesso.',
            'data'      => []
        ];
    } else {
        $retorno = [
            'status'    => 'nok',
            'mensagem'  => 'Nenhuma alteração realizada (registro inexistente ou dados idênticos).',
            'data'      => []
        ];
    }
    
    $stmt->close();
    $conexao->close();

    header("Content-type:application/json;charset:utf-8");
    echo json_encode($retorno);
?>
