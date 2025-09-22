import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { CartService } from '../../services/cart.service';
import { canComponentDeactivate } from '../../auth.deactivate';
import { Observable } from 'rxjs';
import { ProductCommentsComponent } from '../product-comments/product-comments.component';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit, canComponentDeactivate {
  productId: number = 0;
  product: any;

  @ViewChild('productComment', { static: true })
  productComponent!: ProductCommentsComponent;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductsService,
    private cartService: CartService
  ) {
    debugger;

    // Fetch product from API using this.productId
  }
  canDeactivate(): boolean | Observable<boolean> | Promise<boolean> {
    debugger;
    if (this.productComponent?.commentText.length > 0) {
      return confirm('comments not saved');
    } else {
      return true;
    }
  }
  ngOnInit(): void {
    this.productId = +(this.route.snapshot.paramMap.get('id') || 0);
    this.route.params.subscribe((params: Params) => {
      this.productId = +params['id'];
    this.productService.getProduct(this.productId).subscribe({
        next: (data) => {
          debugger
          this.product = data;
        },
      });
    });
  }

  addToCart(no: number) {
    this.cartService.addToCart();
  }

  addCommentToProduct(comment: string) {
    this.product.comments.push(comment);
  }
}
