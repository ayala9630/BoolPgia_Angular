import { Component, Input, output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-game-board',
  imports: [],
  templateUrl: './game-board.html',
  styleUrl: './game-board.scss'
})
export class GameBoard {
  @Input() curColor: string = ""

  circleToPaint: number[] = []
  userSolution = output<string[]>()
  tries: number = 6
  mat: string[][] = Array(this.tries).fill(Array(4).fill("rgb(211, 211, 211)"))
  matBorder: string[][] = Array(this.tries).fill(Array(4))
  matDisabled: boolean[][] = Array(this.tries).fill(Array(4).fill(true))
  ans: object = {}
  count: number = 0;
  solution: string[] = []
  curLine: number = 0

  ngOnInit() {
    this.changeLine(false)
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes["curColor"]) {
      console.log(changes);
      let i = this.circleToPaint[0]
      let j = this.circleToPaint[1]
      let arr = [...this.mat[i]]
      arr[j] = this.curColor
      this.mat[i] = arr;
      console.log(this.mat);
    }
  }


  chooseCircle(i: number, j: number) {
    this.matBorder.fill([])
    //this.circleToPaint.emit([i,j]);
    let arr = [...this.matBorder[i]]
    arr[j] = "solid 5px white"
    this.matBorder[i] = arr;
    this.circleToPaint = [i, j]
    // console.log(this.matBorder);

  }

  checkSolution() {
    let x = this.mat[this.curLine].find(x => x == "rgb(211, 211, 211)")
    if (!x) {
      console.log(this.mat[this.curLine]);
      this.userSolution.emit(this.mat[this.curLine])
      this.changeLine(true)
      this.curLine++
      this.changeLine(false)
    }
  }

  changeLine(type: boolean) {
    let arr = [...this.matDisabled[this.curLine]]
    arr.fill(type)
    this.matDisabled[this.curLine] = arr
  }
}
