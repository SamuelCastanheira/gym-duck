export class GrupoMuscular {
  public readonly id: string
  public nome: string
  public cor: string
  public icone: string

  constructor(nome: string, cor: string, icone: string) {
    this.id = Date.now().toString(36) + Math.random().toString(36).substring(2)
    this.nome = nome
    this.cor = cor
    this.icone = icone
  }
}