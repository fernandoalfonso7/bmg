export const cadastrarTedAutomaticoData = {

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

  // ✅ CT002 - Cadastro já existente (mesma massa do válido)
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

  // ✅ CT003 - NumeroBeneficio inválido (zero)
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


  //  CT004 - Múltiplos campos inválidos (agência, tipoConta, numeroConta)
  camposInvalidosCombinados: {
    body: {
      numeroBeneficio: 1234567890,
      codigoBanco: 318,
      agencia: 0,            // inválido
      digitoAgencia: '0',
      numeroConta: 0,        // inválido
      digitoConta: '0',
      tipoConta: 0,          // inválido
      usuario: 'QA_AUTOMATION',
      origem: 1
    }
  }

}