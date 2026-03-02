import { Component, OnInit } from '@angular/core';
import { Product } from '../model/interface';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  productarr!:Product[]
  constructor(private productservice:ProductService) { }

  ngOnInit(): void {
    this.fetchallproducts()
  }

  fetchallproducts(){
    this.productservice.fetchallproducts().subscribe(res =>{
      this.productarr = res
    })
  }

}
