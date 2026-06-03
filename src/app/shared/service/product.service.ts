import { Injectable } from '@angular/core';
import { Iprod, Ires } from '../model/product';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private editobj$ : Subject<Iprod> = new Subject<Iprod>()

  editobservable = this.editobj$ as Observable<Iprod>

  productsArr:Array<Iprod> = [
  {
    id: 'CL201',
    name: 'Women Floral Dress',
    content: 'Beautiful floral dress designed for parties, outings, and special occasions.',
    price: 1899,
    imgUrl: 'https://picsum.photos/500/300?random=21'
  },
  {
    id: 'CL202',
    name: 'Designer Saree',
    content: 'Elegant saree with premium fabric and modern design for festive events.',
    price: 2999,
    imgUrl: 'https://picsum.photos/500/300?random=22'
  },
  {
    id: 'CL203',
    name: 'Women Kurti',
    content: 'Comfortable cotton kurti suitable for office wear and daily use.',
    price: 999,
    imgUrl: 'https://picsum.photos/500/300?random=23'
  },
  {
    id: 'CL204',
    name: 'Handbag',
    content: 'Stylish handbag with spacious compartments and premium finish.',
    price: 1499,
    imgUrl: 'https://picsum.photos/500/300?random=24'
  },
  {
    id: 'CL205',
    name: 'Women Blazer',
    content: 'Professional blazer perfect for office meetings and formal occasions.',
    price: 2499,
    imgUrl: 'https://picsum.photos/500/300?random=25'
  }
];
  constructor() { }

  oneditprodect(prod:Iprod){
    this.editobj$.next(prod)
  }

fetchdata():Observable<Iprod[]>{
  return of(this.productsArr)
}

onaddproduct(prod:Iprod):Observable<Ires<Iprod>>{
  this.productsArr.push(prod)
  return of({
    msg:`Product Added Successfully`,
    data:prod
  })
}

onpointermove(remo:String):Observable<Ires<Iprod>>{
let getindex = this.productsArr.findIndex(t=>t.id===remo)
let remove = this.productsArr.splice(getindex,1)
return of ({
  msg:`Product Removed Successfully`,
  data:remove[0]
})
  }


  onupdateproduct(uprod:Iprod):Observable<Ires<Iprod>>{
    let getindex = this.productsArr.findIndex(t=>t.id===uprod.id)
    this.productsArr[getindex]=uprod
return of ({
  msg:`Product Updated Successfully`,
  data:uprod
})

  }


}
