import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-product-comments',
  standalone: false,
  templateUrl: './product-comments.component.html',
  styleUrl: './product-comments.component.css'
})
export class ProductCommentsComponent {
 commentText: string = '';

 @Input() productID:number=0;
  @Output() commentSubmitted = new EventEmitter<string>();

  constructor(private productService:ProductsService){}

  submitComment() {
    if (this.commentText.trim()) {
      this.productService.addCommentToProduct(this.productID,this.commentText);
      this.commentSubmitted.emit(this.commentText.trim());
      this.commentText = '';
    }
  }
}
