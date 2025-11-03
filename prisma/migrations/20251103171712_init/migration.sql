-- CreateTable
CREATE TABLE "influencers" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "nicho" TEXT NOT NULL,
    "plataforma" TEXT NOT NULL,
    "seguidores" DOUBLE PRECISION NOT NULL,
    "ultimoPost" TEXT,
    "pais" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "influencers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "influencers_nome_key" ON "influencers"("nome");
