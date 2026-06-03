import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iprod } from '../../model/product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  geteditobj!:Iprod
  isineditmode:boolean=false
  @ViewChild('prodform') prodform!:NgForm
  constructor(private _productservie:ProductService,private _snackbar:SnackbarService) { }

  ngOnInit(): void {
this._productservie.editobservable
.subscribe({
  next:data=>{
    this.prodform.form.patchValue(data)
    this.isineditmode=true
    this.geteditobj=data
  }
})

  }

  onsubmit(){
if(this.prodform.valid){
  let prodobj:Iprod={
    ...this.prodform.value,
    id:Date.now().toString()
  }
  this._productservie.onaddproduct(prodobj)
  .subscribe({
    next:data=>{
      this._snackbar.opensnackbar(data.msg)
      this.prodform.reset()
    },
    error:err=>{
      this._snackbar.opensnackbar(err)
    }
  })
}
  }

onupdate(){
  if(this.prodform.valid){
    let updatedobj:Iprod={
      ...this.prodform.value,
      id:this.geteditobj.id
    }
    this._productservie.onupdateproduct(updatedobj)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
        this.isineditmode=false
        this.prodform.reset()
      },
      error:err=>{
        this._snackbar.opensnackbar(err)
      }
    })
  }
}

}
