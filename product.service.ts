import { Injectable } from '@angular/core';
import { Product } from './model/interface';
import { products } from './const/product';
import { Observable, of } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

  productsarr:Product[] = products
  constructor() { }

  fetchallproducts():Observable<Product[]>{
    return of(this.productsarr)
  }

  fetchproductbyid(id:number):Observable<Product>{
    let product = this.productsarr.find(p => p.id === id)!

    return of(product)
  }

  newproduct(val:Product):Observable<number>{
    let product = this.productsarr.push(val)
    return of(product)
  }

  removeproduct(id:number):Observable<Product>{
    let getindex = this.productsarr.findIndex(P => P.id === id)

    let product = this.productsarr.splice(getindex, 1)

    return of(product[0])
  }

  updateproduct(val:Product):Observable<number>{
    let getindex = this.productsarr.findIndex(p => p.id === val.id)

    this.productsarr[getindex] = val

    return of(getindex)
  }
}
