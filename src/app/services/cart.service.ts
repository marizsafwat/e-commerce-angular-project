import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  inCartNumber=new BehaviorSubject<number>(0);

  constructor() { }

  addToCart(){
    let current=this.inCartNumber.value;
    this.inCartNumber.next(current+1);
  }

  getCartNumber():Observable<number>{
    return this.inCartNumber;
  }
}
