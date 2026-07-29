/**
 * Dados do grupo "biometria-digital"
 * Projeto: CEAT - Visao 360
 */
export const relacaoDedosBiometriaParams = {

  // CT01 - CPF valido para consultar a relacao de dedos cadastrados
  cenarioValido: {
    cpf: '10140265635'
  },

  // CT02 - CPF sem biometria digital cadastrada (ajustar massa conforme retorno real)
  cenarioSemBiometriaCadastrada: {
    cpf: '36832788894'
  },

  // CT03 - CPF com formato invalido
  cenarioCpfInvalido: {
    cpf: '123'
  }

}