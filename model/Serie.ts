
export class Serie {
  public readonly id: string
  public ordem: number
  public carga?: number
  public reps?: number
  public duracao?: number
  public descansoSegundos?: number
  public concluida: boolean

  constructor(ordem: number) {
    this.id = Date.now().toString(36) + Math.random().toString(36).substring(2)
    this.ordem = ordem
    this.concluida = false
  }

  public volume(): number {
    if (this.carga && this.reps) {
      return this.carga * this.reps
    }
    return 0
  }
}