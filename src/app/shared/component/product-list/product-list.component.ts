import { Component, OnInit } from '@angular/core';
import { Iprod } from '../../model/product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmatuionComponent } from '../getconfirmatuion/getconfirmatuion.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
productarry:Array<Iprod> = []
  constructor(private _productservic:ProductService,private _snackbar:SnackbarService,private _matdilog:MatDialog) { }

  ngOnInit(): void {

    this._productservic.fetchdata()
    .subscribe({
      next:data=>{
        this.productarry=data
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }

  onremove(remov:string){

    let configmat = new MatDialogConfig()
    configmat.width='400px',
    configmat.data=`Are You Sure Remove Data`,
    configmat.disableClose=true


 let matdilog = this._matdilog.open(GetconfirmatuionComponent,configmat)
matdilog.afterClosed().subscribe(isconfirm=>{
  if(isconfirm){
this._productservic.onpointermove(remov)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
      },
      error:err=>{
        this._snackbar.opensnackbar(err)
      }
    })
  }
})

    
  }

  oneditprod(prod:Iprod){
    this._productservic.oneditprodect(prod)
  }

}
