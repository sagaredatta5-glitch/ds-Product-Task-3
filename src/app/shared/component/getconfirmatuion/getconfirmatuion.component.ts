import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconfirmatuion',
  templateUrl: './getconfirmatuion.component.html',
  styleUrls: ['./getconfirmatuion.component.scss']
})
export class GetconfirmatuionComponent implements OnInit {
getmsg!:string
  constructor(private _matdilog:MatDialogRef<GetconfirmatuionComponent> ,
    @Inject(MAT_DIALOG_DATA) msg:string
  ) { this.getmsg=msg}

  ngOnInit(): void {
  }

  onclick(falg:boolean){
    this._matdilog.close(falg)
  }

}
