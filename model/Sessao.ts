// models/Sessao.ts

import { Bloco } from './Bloco'

export class Sessao {
  public readonly id: string
  public data: Date
  public nome: string
  public blocos: Bloco[]
  public finalizada: boolean

  constructor(nome: string) {
    this.id = Date.now().toString(36) + Math.random().toString(36).substring(2)
    this.nome = nome
    this.data = new Date()
    this.blocos = []
    this.finalizada = false
  }

  public adicionarBloco(bloco: Bloco) {
    this.blocos.push(bloco)
  }

  public finalizar() {
    this.finalizada = true
  }
}