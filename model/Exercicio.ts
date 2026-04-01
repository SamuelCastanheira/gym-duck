export type TipoExercicio = 'dinamico' | 'isometrico'

export class Exercicio {
  public readonly id: string
  public nome: string
  public grupoMuscular?: string
  public tipo: TipoExercicio

  constructor(
    nome: string,
    grupoMuscular: string,
    tipo: TipoExercicio
  ) {
    this.id = Date.now().toString(36) + Math.random().toString(36).substring(2)
    this.nome = nome
    this.grupoMuscular = grupoMuscular
    this.tipo = tipo
  }
}