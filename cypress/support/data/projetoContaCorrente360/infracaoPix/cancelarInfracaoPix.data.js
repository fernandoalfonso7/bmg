export const cancelarInfracaoPixParams = {

  // CT01 – parâmetros válidos - cancelada com sucesso
  sucessoCancelamento: {
    headers: {
      'External-Infraction-Id': '019df8c5-1937-58da-ce07-979eaccdc472',
      'Idempotency-Id': '00ec39f3-e9c6-4ae1-9238-189d86498c8a'
    }
  },

  // CT02 – parâmetros válidos - status não permite cancelamento
  statusNaoPermiteCancelamento: {
    headers: {
      'External-Infraction-Id': '019df8c5-1937-58da-ce07-979eaccdc472',
      'Idempotency-Id': '00ec39f3-e9c6-4ae1-9238-189d86498c8d'
    }
  },

  // CT03 – External-Infraction-Id inválido e Idempotency-Id inválido
  parametrosInvalido: {
    headers: {
      'External-Infraction-Id': '019df8c5-1937-58da-ce07-979eaccdc471',
      'Idempotency-Id': '00ec39f3-e9c6-4ae1-9238-189d86498c8e'
    }
  },

  // CT04 – External-Infraction-Id válido e Idempotency-Id inválido
  idempotencyInvalido: {
    headers: {
      'External-Infraction-Id': '98b2a726-ab4f-4a24-9ab5-8c8872b2b2c3',
      'Idempotency-Id': '00ec39f3-e9c6-4ae1-9238-189d86498c8e'
    }
  },

  // CT05 – External-Infraction-Id inválido e Idempotency-Id válido
  externalInvalido: {
    headers: {
      'External-Infraction-Id': '019df8c5-1937-58da-ce07-979eaccdc471',
      'Idempotency-Id': '00ec39f3-e9c6-4ae1-9238-189d86498c8a'    
    }
  }

}