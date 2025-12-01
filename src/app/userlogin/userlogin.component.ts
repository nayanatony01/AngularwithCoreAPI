import { Component } from '@angular/core';
import { MyserviceService } from '../myservice.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-userlogin',
  imports: [FormsModule],
  templateUrl: './userlogin.component.html',
  styleUrl: './userlogin.component.css'
})
export class UserloginComponent {
  logData={uname:'',password:''};
  loginResponse:string='';
  constructor(private ser:MyserviceService,private router:Router){}

  onLogin(){
    this.ser.login(this.logData)
    .subscribe(response=> {
      //this.loginResponse=response.message
      const uid=response?.userId;
      if(uid==undefined)
      {
        this.loginResponse=response.message
      }
      else
      {
        this.router.navigate(['/userprofile',uid]);
      }
    },

    (error)=>{this.loginResponse=error}
    );
  }
}
