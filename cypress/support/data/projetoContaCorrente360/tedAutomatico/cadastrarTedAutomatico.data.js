export const cadastrarTedAutomaticoData = {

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

  numeroBeneficioZero: {
    body: {
      numeroBeneficio: 0,
      codigoBanco: 318,
      agencia: 89,
      numeroConta: 111987925,
      digitoConta: '1',
      tipoConta: 1,
      usuario: 'QA_AUTOMATION',
      origem: 1
    }
  },

  semNumeroConta: {
    body: {
      numeroBeneficio: 1234567890,
      codigoBanco: 318,
      agencia: 89,
      digitoAgencia: '0',
      tipoConta: 1,
      usuario: 'QA_AUTOMATION',
      origem: 1
    }
  }

}
