
// Nome: SEU NOME

import express from 'express';

import {
    listarFornecedores,
    buscarPorCNPJ,
    buscarPorGrupo,
    buscarMaiorVcompras,
    cadastrarFornecedor,
    atualizarFornecedor,
    deletarFornecedor
} from '../controllers/fornecedorController.js';

const router = express.Router();

// GET
router.get('/fornecedores', listarFornecedores);

router.get('/fornecedores/cnpj/:cnpj', buscarPorCNPJ);

router.get('/fornecedores/grupo/:grupo', buscarPorGrupo);

router.get('/fornecedores/maior-vcompras', buscarMaiorVcompras);

// POST
router.post('/fornecedores', cadastrarFornecedor);

// PUT
router.put('/fornecedores/cnpj/:cnpj', atualizarFornecedor);

// DELETE
router.delete('/fornecedores/cnpj/:cnpj', deletarFornecedor);

export default router;
