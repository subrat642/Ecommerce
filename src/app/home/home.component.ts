import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  popularProducts:Product[] |undefined;
  trendyProducts:Product[] |undefined;
  constructor(private product:ProductService) { }

  ngOnInit(): void {
    //Fetch the Popular products
    this.product.popularProductsFetch().subscribe((res)=>{
      this.popularProducts= res;
    });

    //Fetch the trendy products
    this.product.trendyProductFetch().subscribe((res)=>{
      this.trendyProducts =res;
    })

  }

}
