import { Component } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { MyserviceService } from '../myservice.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-userprofile',
  imports: [CommonModule],
  templateUrl: './userprofile.component.html',
  styleUrl: './userprofile.component.css'
})

export class UserprofileComponent {
  profileImage:string='';
  userData={uid:0,name:'',age:0,addr:'',email:'',photo:'',uname:'',password:''};
  constructor(public rest:MyserviceService,private route:ActivatedRoute,private router:Router){}

  ngOnInit(){debugger;
    const uId=this.route.snapshot.paramMap.get('id');
    if(uId!==null&&uId!==undefined){
      this.rest.getProfile(uId).subscribe(uData=>{
        this.userData=uData;
        this.profileImage=`data:image/jpeg;base64,${this.userData.photo}`;
      });
    }
  }
}
