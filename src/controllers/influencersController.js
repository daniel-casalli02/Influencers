import * as influencersModel from '../models/influencersModel.js'

export const listarTodos = async (req, res) => {
    try {
        const influencers = await influencersModel.encontreTodos();

        if(!influencers || influencers.length === 0){
            res.status(404).json({
                total: influencers.length,
                mensagem: 'Não há um influencer na lista',
                influencers
            })
        }

        res.status(200).json({
            total: influencers.length,
            mensagem: 'Lista de influencers',
            influencers
        })
    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno de servidor',
            detalhes: error.message,
            status: 500
        });
    }
}

export const listarUm = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const influencer = await influencersModel.encontreUm(id);

        if(!influencer){
            return res.status(404).json({
                erro: "influencer não encontrado",
                mensagem: 'Verifique o id do influencer',
                id: id
            })
        }

        res.status(200).json({
            message: 'influencer encontrado',
            influencer
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno de servidor',
            detalhes: error.message,
            status: 500
        })
    }
}

export const criar = async (req, res) => {
    try {
        const { id, nome, nicho, plataforma, seguidores, engajamento, ultimoPost, pais, ativo } = req.body;
        
        const dado = { id, nome, nicho, plataforma, seguidores, engajamento, ultimoPost, pais, ativo }

    const novoInfluencer = await influencersModel.criar(req.body)
    
    res.status(201).json({
        mensagem: 'Influencer criado com sucesso!',
        influencer: novoInfluencer
    })

    } catch (error) {
        res.status(500).json({
            erro: 'erro ao criar o influencer ',
            detalhes: error.message
        })
    }
}

export const deletar = async (req, res) => {
    try {
        const id = parseInt(req.params.id)

        const influencerExiste = await influencersModel.encontreUm(id);

        if(!influencerExiste){
            return res.status(404).json({
                erro: 'influencer com esse id não encontrado',
                id: id
            })
        }

        await influencersModel.deletar(id)

        res.status(200).json({
            message: 'influencer apagado com sucesso',
            influencerRemovida: influencerExiste
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao apagar influencer',
            detalhes: error.message
        })
        
    }
}

export const atualizar = async (req, res) => {
    try {
    
    const id = parseInt(req.params.id);
    const dados = req.body;

    const influencerExiste = await influencersModel.encontreUm(id);

    if(!influencerExiste) {
        return res.status(404).json({
            erro: 'Esse influencer não existe',
            id: id
        })
    }

    const influencerAtualizado = await influencersModel.atualizar(id, dados)

    return res.status(200).json({
        mensagem: 'influencer atualizada com sucesso!',
        influencer: influencerAtualizado
    })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao atualizar a influencer',
            detalhes: error.message
        })
    }
}