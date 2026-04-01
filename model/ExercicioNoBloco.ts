import { Metodo } from './Metodo'
import { Serie } from './Serie'

export class ExercicioNoBloco {
  public readonly id: string
  public exercicioId: string
  public metodo: Metodo
  public ordem: number
  public series: Serie[]

  constructor(
    exercicioId: string,
    ordem: number,
    metodo: Metodo = 'normal'
  ) {
    this.id = Date.now().toString(36) + Math.random().toString(36).substring(2)
    this.exercicioId = exercicioId
    this.ordem = ordem
    this.metodo = metodo
    this.series = []
  }

  public adicionarSerie(serie: Serie) {
    this.series.push(serie)
  }
}