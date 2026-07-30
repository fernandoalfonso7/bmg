/**
 * Dados do grupo "questionario"
 * Projeto: CEAT - Visao 360
 */
export const obterQuestionarioParams = {

  // CT01 - Consulta com cpf e protocolo validos
  cenarioValido: {
    cpf: '10140265635',
    protocolo: 123456789
  },

  // CT02 - Consulta sem cpf (espera erro 400)
  cenarioSemCpf: {
    protocolo: 123456789
  },

  // CT03 - Consulta sem protocolo (espera erro 400)
  cenarioSemProtocolo: {
    cpf: '10140265635'
  },

  // CT04 - Protocolo inexistente/regra de negocio (espera erro 422)
  cenarioRegraNegocio: {
    cpf: '10140265635',
    protocolo: 999999999
  }

}
