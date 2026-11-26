
// Nome: SEU NOME

import { fornecedores } from '../models/fornecedorModel.js';

// GET - listar todos
export function listarFornecedores(req, res) {
    res.status(200).json(fornecedores);
}

// GET - buscar por CNPJ
export function buscarPorCNPJ(req, res) {
    const cnpj = req.params.cnpj;

    const fornecedor = fornecedores.find(
        f => f.cnpj === cnpj
    );

    if (fornecedor) {
        res.status(200).json(fornecedor);
    } else {
        res.status(404).json({
            mensagem: `Fornecedor com CNPJ ${cnpj} não encontrado`
        });
    }
}

// GET - buscar por grupo
export function buscarPorGrupo(req, res) {
    const grupo = req.params.grupo.trim();

    const fornecedoresgrupo = fornecedores.filter(
        f => f.grupo.toLowerCase() === grupo.toLowerCase()
    );

    if (fornecedoresgrupo.length > 0) {
        res.status(200).json(fornecedoresgrupo);
    } else {
        res.status(404).json({
            mensagem: `Nenhum fornecedor encontrado no grupo ${grupo}`
        });
    }
}

// GET - maior valor de compras
export function buscarMaiorVcompras(req, res) {
    if (fornecedores.length === 0) {
        return res.status(404).json({
            mensagem: 'Nenhum fornecedor cadastrado'
        });
    }

    const maior = fornecedores.reduce(
        (maior, f) => f.vcompras > maior.vcompras ? f : maior
    );

    res.status(200).json(maior);
}

// POST - cadastrar fornecedor
export function cadastrarFornecedor(req, res) {
    const { fornecedor, cnpj, grupo, vcompras } = req.body;

    if (!fornecedor || !cnpj || !grupo || vcompras === undefined) {
        return res.status(400).json({
            mensagem: 'Todos os campos são obrigatórios'
        });
    }

    const novoFornecedor = {
        fornecedor,
        cnpj,
        grupo,
        vcompras: parseFloat(vcompras)
    };

    fornecedores.push(novoFornecedor);

    res.status(201).json(novoFornecedor);
}

// PUT - atualizar fornecedor
export function atualizarFornecedor(req, res) {
    const cnpj = req.params.cnpj;
    const { fornecedor, novoCnpj, grupo, vcompras } = req.body;

    const index = fornecedores.findIndex(
        f => f.cnpj === cnpj
    );

    if (index === -1) {
        return res.status(404).json({
            mensagem: `Fornecedor com CNPJ ${cnpj} não encontrado`
        });
    }

    if (!fornecedor || !grupo || vcompras === undefined) {
        return res.status(400).json({
            mensagem: 'Todos os campos são obrigatórios'
        });
    }

    fornecedores[index] = {
        fornecedor,
        cnpj: novoCnpj || cnpj,
        grupo,
        vcompras: parseFloat(vcompras)
    };

    res.status(200).json(fornecedores[index]);
}

// DELETE - excluir fornecedor
export function deletarFornecedor(req, res) {
    const cnpj = req.params.cnpj;

    const index = fornecedores.findIndex(
        f => f.cnpj === cnpj
    );

    if (index === -1) {
        return res.status(404).json({
            mensagem: `Fornecedor com CNPJ ${cnpj} não encontrado para exclusão`
        });
    }

    const [fornecedorRemovido] = fornecedores.splice(index, 1);

    res.status(200).json({
        mensagem: `Fornecedor ${fornecedorRemovido.fornecedor} removido com sucesso`,
        fornecedor: fornecedorRemovido
    });
}
