import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const encontreTodos = async () => {
    return await prisma.influencers.findMany({
        orderBy: {id: 'asc'}
    })
}

export const encontreUm = async (id) => {
    return await prisma.influencers.findUnique({
        where: { id: Number(id) }
    })
}

export const criar = async (dado) => {
    return await prisma.influencers.create({
        data: {
            nome: dado.nome,
            nicho: dado.nicho,
            plataforma: dado.plataforma,
            seguidores: dado.seguidores,
            engajamento: dado.engajamento,
            ultimoPost: dado.ultimoPost,
            pais: dado.pais,
            ativo: dado.ativo
        }
    })
}

export const deletar = async (id) => {
    return await prisma.influencers.delete({
        where: { id: Number(id) }
    })
}

export const atualizar = async (id, dado) => {
    return await prisma.influencers.update({
        where: { id: Number(id) },
        data: {
            ...(dado.nome && { nome: dado.nome }),
            ...(dado.nicho && { nicho: dado.nicho }),
            ...(dado.plataforma && { plataforma: dado.plataforma }),
            ...(dado.seguidores && { seguidores: dado.seguidores }),
            ...(dado.engajamento && { engajamento: dado.engajamento }),
            ...(dado.ultimoPost && { ultimoPost: dado.ultimoPost }),
            ...(dado.pais && { pais: dado.pais }),
            ...(dado.ativo && { ativo: dado.ativo })
        }
    })
}