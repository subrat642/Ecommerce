import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';
import {faTrash, faEdit} from '@fortawesome/free-solid-svg-icons' //to use ICON
@Component({
  selector: 'app-seller-home',
  templateUrl: './seller-home.component.html',
  styleUrls: ['./seller-home.component.css']
})
export class SellerHomeComponent implements OnInit {
  indivisualProducts: Product[] | undefined;
  deleteSuccessfulMessage: string | undefined = '';
  deleteIcon = faTrash //to use ICON used in delete button in HTML file
  editIcon = faEdit //to use ICON used in Edit button in HTML file

  constructor(private product: ProductService) { }

  ngOnInit(): void {
    this.list();
  }
  //To get the list of the Products
  list() {
    this.product.productList().subscribe((res) => {
      if (res) {
        this.indivisualProducts = res;
      }
    })
  }
  deleteProduct(id: number) {
    this.product.deleteItem(id).subscribe((res) => {
      if (res) {
        this, this.deleteSuccessfulMessage = "Product Deleted Successfully";
        this.list(); //To get the latest products after delete API call
      }
    })
    setTimeout(() => (this.deleteSuccessfulMessage = undefined), 2000);
  }
}
