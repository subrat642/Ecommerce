import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-seller-update-product',
  templateUrl: './seller-update-product.component.html',
  styleUrls: ['./seller-update-product.component.css']
})
export class SellerUpdateProductComponent implements OnInit {
  updateMessage:string|undefined = '';
  productData: Product | undefined; //befor calling API the variable need some type so undefined declared
  constructor(private activatedRoue: ActivatedRoute,
    private router:Router,
    private product: ProductService
  ) { }

  ngOnInit(): void {
    let productId: string | null = this.activatedRoue.snapshot.paramMap.get('id');
    // here productID && works as if(productID)
    productId && this.product.populateProduct(productId).subscribe((res) => {
      this.productData = res;
    })
  }
  update(data: Product) {
    if(this.productData){
      data.id = this.productData.id; // Form we are not sending ID so here we are forcefully adding ID to the Data
    }
    this.product.updateProduct(data).subscribe((res) => {
      if(res){
        this.updateMessage = "Product Updated Successfully" 
      }
      setTimeout(()=>{
        this.updateMessage=undefined
        this.router.navigate(['seller-home']);
      },2000);
      
    })
  }
}
