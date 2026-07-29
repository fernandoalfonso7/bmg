const X_API_DOCUMENTO = '10140265635'

export const cadastrarTedAutomaticoData = {
  documento: X_API_DOCUMENTO,


  // ✅ CT001 - Cadastro válido
  cadastroValido: {
    body: {
      numeroBeneficio: 1,
      codigoBanco: 33,
      agencia: 89,
      digitoAgencia: '0',
      numeroConta: 12345,
      digitoConta: '6',
      tipoConta: 1,
      usuario: 'QA_AUTOMATION',
      origem: 1
    }
  },

  // ✅ CT002 - Cadastro já existente
  cadastroExistente: {
    body: {
      numeroBeneficio: 1,
      codigoBanco: 33,
      agencia: 89,
      digitoAgencia: '0',
      numeroConta: 12345,
      digitoConta: '6',
      tipoConta: 1,
      usuario: 'QA_AUTOMATION',
      origem: 1
    }
  },

  // ✅ CT003 - Payload vazio (validação completa de campos obrigatórios)
  payloadVazio: {
    body: {}
  }

}