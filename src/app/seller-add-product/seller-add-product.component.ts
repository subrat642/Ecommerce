import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-seller-add-product',
  templateUrl: './seller-add-product.component.html',
  styleUrls: ['./seller-add-product.component.css']
})
export class SellerAddProductComponent implements OnInit {
  message: string |undefined = '';
  constructor(private product: ProductService) { }

  ngOnInit(): void {
  }
  submit(data: Product) {
    this.product.addProduct(data);
    if (this.product.productAddMessage) {
      this.message = 'Poduct Added Successfully';
    }
    setTimeout(() => (this.message = undefined), 3000) // product add message will be disappear
  }
}
