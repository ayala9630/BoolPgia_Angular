import { Component, output } from '@angular/core';
import { GameBoard } from '../game-board/game-board';
import { Score } from '../score/score';

@Component({
  selector: 'app-colors',
  imports: [GameBoard,Score],
  templateUrl: './colors.html',
  styleUrl: './colors.scss'
})
export class Colors {
  userSolution: string[] = []
  colors: string[] = ["red", "orange", "yellow", "green", "lightblue", "blue"]
  colorDisabled: boolean[] = Array(7).fill(false)
  curColor: string = ""

  paint(color: string) {
    let i;
    for (i = 0; i < this.colors.length; i++) {
      if (this.colors[i] == this.curColor)
        break
    }
    if (i < this.colors.length)
      this.colorDisabled[i] = false
    this.curColor = color;
    for (i = 0; i < this.colors.length; i++) {
      if (this.colors[i] == this.curColor)
        break
    }
    this.colorDisabled[i] = true
  }

  setSolution(arr:string[]) {
    this.userSolution=arr
  }
}