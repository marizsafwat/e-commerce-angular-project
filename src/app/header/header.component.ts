import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{

  constructor(public cartService:CartService, public authService:AuthService,public route:Router){}
  
  incartNumber:number=0;
  ngOnInit(): void {
    this.cartService.getCartNumber().subscribe((num:number)=>{
      this.incartNumber=num;
    })
  }

  onLogOut(){
    this.authService.logOut();
    this.route.navigate(['/']);
  }
}

