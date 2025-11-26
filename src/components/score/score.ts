import { Component, Input, SimpleChanges } from '@angular/core';
import { boolPgiaModel } from '../../models/solve/boolPgiaModel';

@Component({
  selector: 'app-score',
  imports: [],
  templateUrl: './score.html',
  styleUrl: './score.scss'
})
export class Score {
  @Input() colorsArr: string[] = []
  @Input() userSolution_score: string[] = []
  tries: number = 6
  solution: string[] = []
  arr: string[][] = Array(this.tries).fill(Array(4).fill("gray"))
  curLine: number = 0


  ngOnInit() {
    while (this.solution.length < 4) {
      let c = this.colorsArr[Math.floor(Math.random() * (this.colorsArr.length - 1))]
      let check = this.solution.find(x => x == c)
      if (!check)
        this.solution.push(c)
    }
    console.log(this.solution);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes["userSolution_score"] && !changes["userSolution_score"].firstChange)
      this.check()
  }

  check() {
    let ind = 3
    for (let i = 0; i < this.userSolution_score.length; i++) {
      if (this.solution[i] == this.userSolution_score[i]) {
        let x = [...this.arr[this.curLine]]
        x[ind--] = "black"
        this.arr[this.curLine] = x
        if (ind == -1) {
          alert("wow!!!!!!!!!🏆🏆🏆")
          return
        }
      }
    }
    for (let i = 0; i < this.userSolution_score.length; i++) {
      let j = this.solution.find(x => x == this.userSolution_score[i])
      if (j && this.solution[i] != this.userSolution_score[i]) {
        let x = [...this.arr[this.curLine]]
        x[ind--] = "white"
        this.arr[this.curLine] = x
      }
    }
    if (this.curLine == this.tries - 1)
      alert("😟Game Over😟");
    this.curLine++
  }
}
