import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  constructor(private http: HttpClient) {}
  key: string = '';
  products = [
    {
      id: 1,
      title: 'Wireless Headphones',
      description: 'Noise-cancelling over-ear headphones.',
      price: 89.99,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
      inStock: true,
      comments: [''],
    },
    {
      id: 2,
      title: 'Smart Watch',
      description: 'Track your fitness and receive notifications.',
      price: 129.99,
      imageUrl: 'https://images.unsplash.com/photo-1668069225941-37356a72faac',
      comments: [''],
    },
    {
      id: 3,
      title: 'Bluetooth Speaker',
      description: 'Portable speaker with high-quality sound.',
      price: 49.99,
      imageUrl: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4',
      comments: [''],
    },
    {
      id: 4,
      title: 'Gaming Mouse',
      description: 'High-precision RGB gaming mouse.',
      price: 39.99,
      imageUrl: 'https://images.unsplash.com/photo-1616296425622-4560a2ad83de',
      comments: [''],
    },
    {
      id: 5,
      title: '4K Monitor',
      description: 'Ultra HD display for work and gaming.',
      price: 299.99,
      imageUrl:
        'https://plus.unsplash.com/premium_photo-1669380425564-6e1a281a4d30',
      comments: [''],
    },
    {
      id: 6,
      title: 'Laptop Backpack',
      description: 'Water-resistant backpack with USB charging port.',
      price: 59.99,
      imageUrl: 'https://images.unsplash.com/photo-1667411424771-cadd97150827',
      comments: [''],
    },
    {
      id: 7,
      title: 'Smartphone Gimbal',
      description: 'Stabilizer for smooth video recording.',
      price: 99.99,
      imageUrl:
        'https://plus.unsplash.com/premium_photo-1668438286278-f77b822017bf',
      comments: [''],
    },
    {
      id: 8,
      title: 'LED Desk Lamp',
      description: 'Adjustable lamp with USB charging.',
      price: 24.99,
      imageUrl: 'https://images.unsplash.com/photo-1708513427809-728a7913fc9f',
      comments: [''],
    },
    {
      id: 9,
      title: 'Portable Charger',
      description: '10000mAh power bank with fast charging.',
      price: 34.99,
      imageUrl: 'https://images.unsplash.com/photo-1619489646924-b4fce76b1db5',
      comments: [''],
    },
  ];

  createShopProducts() {
    debugger;
    return this.http.post(
      'https://steps-learning-default-rtdb.firebaseio.com/products.json',
      this.products
    );
  }

  getAllProducts() {
    return this.http
      .get<any>(
        'https://steps-learning-default-rtdb.firebaseio.com/products.json'
      )
      .pipe(
        tap((allProducts) => {
          // Save the key before mapping
          for (const key in allProducts) {
            if (allProducts.hasOwnProperty(key)) {
              this.key = key; // If you're storing in the component
              break; // Only save the first key
            }
          }
        }),
        map((allProducts) => {
          debugger;
          const newProductsFormat = [];
          for (const key in allProducts) {
            if (allProducts.hasOwnProperty(key)) {
              const productGroup = allProducts[key];

              newProductsFormat.push(...productGroup);
              break;
            }
          }
          return newProductsFormat;
        })
      );
  }

  getProduct(id: number) {
    return this.http.get<any>(
      `https://steps-learning-default-rtdb.firebaseio.com/products/${
        this.key
      }/${id - 1}.json`
    );
  }

  addCommentToProduct(id: number, comment: string) {
    let product = this.products.find((x) => x.id == id);
    debugger;
    const updatedComments = product?.comments || [];
    updatedComments.push(comment);
    //product?.comments?.push(comment);
    if (this.key) {
      this.http
        .put(
          `https://steps-learning-default-rtdb.firebaseio.com/products/${
            this.key
          }/${id - 1}/comments.json`,
          updatedComments
        )
        .subscribe({
          next: (data) => {
            console.log(data);
          },
        });
    }
  }
}
