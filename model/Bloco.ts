// models/Bloco.ts

import { ExercicioNoBloco } from './ExercicioNoBloco'

export type TipoBloco =
  | 'simples'
  | 'biset'
  | 'triset'
  | 'circuito'

export class Bloco {
  public readonly id: string
  public tipo: TipoBloco
  public ordem: number
  public exercicios: ExercicioNoBloco[]

  constructor( ordem: number, tipo: TipoBloco = 'simples') {
    this.id = Date.now().toString(36) + Math.random().toString(36).substring(2)
    this.tipo = tipo
    this.ordem = ordem
    this.exercicios = []
  }

  public adicionarExercicio(exercicio: ExercicioNoBloco) {
    this.exercicios.push(exercicio)
  }
}