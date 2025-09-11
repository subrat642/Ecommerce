import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';
import { Login } from '../models/login';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  isUserSignedup = new EventEmitter<boolean>(false);
  invalidDetails = new EventEmitter<boolean>(false);

  constructor(private http:HttpClient,
    private router:Router
  ) { }
  //Signup user by taking data from Form
  userSignup(data:User){
    this.http.post(`http://localhost:3000/users`,data,{observe:'response'})
    .subscribe((res)=>{
      if(res){
        localStorage.setItem('user',JSON.stringify(res.body));
        this.isUserSignedup.emit(true);
        this.router.navigate(['/']);
      }
      
    })
  };
  
  //User Login check
  userLogin(data:Login){
    this.http.get<User[]>(`http://localhost:3000/users/?email=${data.email}&password=${data.password}`,
      {observe:'response'}
    )
    .subscribe((res)=>{
      if(res && res.body?.length){
        this.invalidDetails.emit(false);
        localStorage.setItem('user',JSON.stringify(res.body));
        this.router.navigate(['/']);
      }
      else{
        this.invalidDetails.emit(true); 
      }

    });
   
  }

  onReload(){ //After reload it will check if the user info is there or not in local storage and 
              //if the data is there then it will not show the signUp button again
    if(localStorage.getItem('user')){
      this.router.navigate(['/']);
    }
  }
}
