
import { Pedido } from '../models/pedidos.js';
import { ItensPedido } from '../models/ItensPedidos.js';
import pedidoRepository from '../repositories/pedidoRepository.js';
import { statusPedido } from '../enum/statuspedido.js';

const pedidoControllers = {
    criar: async (req, res) => {        
        try {
            let { clienteId, itens } = req.body;
            const itensPedido = itens.map(item =>
                ItensPedido.criar({
                    produtoId: item.produtoId,
                    quantidade: item.quantidade,
                    valorItem: item.valorItem
                })
            );

            const SubTotalItens = ItensPedido.calcularSubTotal(itensPedido);
            const pedido = Pedido.criar({ clienteId, subTotal: SubTotalItens, status: statusPedido.ABERTO});

            const result = await pedidoRepository.criar(pedido, itensPedido);

            res.status(201).json({
                sucesso: true,
                mensagem: 'Pedido criado com sucesso',
                dados: result
            });
        } catch (error) {
            res.status(500).json({ sucesso: false, mensagem: error.message });
        }
    },

    listar: async (req, res) => {
        try {
            const resultado = await pedidoRepository.selecionar();

            res.status(200).json({
                sucesso: true,
                dados: resultado
            });
        } catch (error) {
            res.status(500).json({
                sucesso: false,
                mensagem: error.message
            });
        }
    },

    deletar: async (req, res) => {
        try {
            const { id } = req.params;
            const resultado = await pedidoRepository.deletar(id);

            res.status(200).json({
                sucesso: true,
                mensagem: 'Pedido deletado com sucesso',
                dados: resultado
            });
        } catch (error) {
            res.status(500).json({
                sucesso: false,
                mensagem: error.message
            });
        }
    },

    adicionarItem: async (req, res) => {
        try {
            const { pedidoId } = req.params;
            const item = ItensPedido.criar(req.body);
           const result = await pedidoRepository.adicionarItem(pedidoId, item);
            
            res.status(201).json({
                sucesso: true,
                mensagem: 'Pedido criado com sucesso',
                dados: result
            });
        } catch (error) {
            res.status(500).json({ sucesso: false, mensagem: error.message });
        }
    },

    editarItem: async (req, res) => {
        try {
            const { pedidoId, itemId } = req.params;
            const { quantidade } = req.body;
           const result = await pedidoRepository.editarItem(pedidoId, itemId, quantidade);
           res.status(201).json({
                sucesso: true,
                mensagem: 'Pedido criado com sucesso',
                dados: result
            });
        } catch (error) {
            res.status(500).json({ sucesso: false, mensagem: error.message });
        }
    },

    excluirItem: async (req, res) => {
        try {
            const { pedidoId, itemId } = req.params;
          const result =  await pedidoRepository.excluirItem(pedidoId, itemId);
           res.status(201).json({
                sucesso: true,
                mensagem: 'Pedido criado com sucesso',
                dados: result
            });
        } catch (error) {
            res.status(500).json({ sucesso: false, mensagem: error.message });
        }
    },  

    alterarStatus: async (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;
           const result = await pedidoRepository.alterarStatus(id, status);
           console.log(result)
           res.status(201).json({
                sucesso: true,
                mensagem: 'Pedido atualizado com sucesso',
                data: result
            });
        } catch (error) {
            res.status(500).json({ sucesso: false, mensagem: error.message });
        }
    }
};

export default pedidoControllers;