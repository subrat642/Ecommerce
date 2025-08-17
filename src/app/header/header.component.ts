import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  menuType: string = 'default';
  sellerName: string = ''; // Seller data to be shown using local storage data
  constructor(private router: Router) { }

  ngOnInit(): void {
    //to check if the page is for seller or not so that we can remove 
    //searchbar and customize the navbar according to seller
    this.router.events.subscribe((val: any) => { //provide the value like URL on routing
      if (val.url) {
        if (localStorage.getItem('seller') && val.url.includes('seller')) {
          this.menuType = 'seller'
          //Seller data fetch from local storage
          if (localStorage.getItem('seller')) {
            let data = localStorage.getItem('seller');
            let sellerdata = data && JSON.parse(data)[0];
            this.sellerName = sellerdata.name;
          }
        }
        else {
          this.menuType = 'default';
        }
      }
    })
  }

  //logout Code
  onLogout() {
    localStorage.removeItem('seller');
    this.router.navigate(['/']);
  }

}
