export const atualizarTedAutomaticoData = {

  // ✅ CT001 - Atualização válida
  atualizacaoValida: {
    body: {
      numeroBeneficio: 1,
      codigoBanco: 33,
      agencia: 12,
      digitoAgencia: '0',
      numeroConta: 111987925,
      digitoConta: '1',
      tipoConta: 1,
      usuario: 'QA_AUTOMATION',
      origem: 1
    }
  },

  // ✅ CT002 - Payload vazio (validação completa de campos obrigatórios)
  payloadVazio: {
    body: {}
  },

  // ✅ CT003 - Benefício inexistente (regra de negócio)
  beneficioInexistente: {
    body: {
      numeroBeneficio: 9,
      codigoBanco: 33,
      agencia: 89,
      digitoAgencia: '0',
      numeroConta: 111987925,
      digitoConta: '1',
      tipoConta: 1,
      usuario: 'QA_AUTOMATION',
      origem: 1
    }
  }

}