import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products.service';

@Component({
  selector: 'app-main-content',
  standalone: false,
  templateUrl: './main-content.component.html',
  styleUrl: './main-content.component.css'
})
export class MainContentComponent implements OnInit{

  emptyProducts:boolean=true;

  constructor(private productsService:ProductsService){}
  products:any[]=[];
  ngOnInit(): void {
    this.productsService.getAllProducts()
    .subscribe({
      next:data=>{
        debugger
        this.products=data;
        this.emptyProducts=data.length>=1?false:true;
      }
    });
  }

  onCreateShop(){
    debugger
    this.productsService.createShopProducts().subscribe({
      next:data=>{
        console.log(data)
      }
    });
  }
}
