import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { query } from '@angular/animations';
import { Product } from '../models/product';

@Component({
  selector: 'app-search-page',
  templateUrl: './search-page.component.html',
  styleUrls: ['./search-page.component.css']
})
export class SearchPageComponent implements OnInit {
  displayItems: Product[] |undefined;

  constructor(private router:Router,
    private activatedRoute : ActivatedRoute,
    private product:ProductService
  ) { }

  ngOnInit(): void {
    let searcheditem = this.activatedRoute.snapshot.paramMap.get('query');
    this.product.searchResult(searcheditem).subscribe((res)=>{
      this.displayItems= res;
    })
  }
  
}
