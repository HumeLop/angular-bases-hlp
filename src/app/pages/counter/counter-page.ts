import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter-page',
  templateUrl: './counter-page.html',
  styleUrl: './counter-page.css',
})
export class CounterPage {
  protected readonly counterSignal = signal(10);
  counter = 10;

  constructor() {
    // effect(() => {
    //   setInterval(() => {
    //     // this.counter += 1;
    //     this.counterSignal.update((v) => v + 1);
    //     console.log('Tick');
    //   }, 2000);
    // });
  }
  increaseBy(value: number) {
    this.counter += value;
    this.counterSignal.update((current) => current + value);
  }

  resetCounter() {
    this.counter = 0;
    this.counterSignal.set(0);
  }
}
