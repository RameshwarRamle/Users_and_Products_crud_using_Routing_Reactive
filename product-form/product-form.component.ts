import { Component, OnInit } from '@angular/core';
import { FormGroup} from '@angular/forms';
import { FormControl } from '@angular/forms';
import { Validators } from '@angular/forms';
import { ProductService } from '../product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  productsform! : FormGroup

  isineditmode: boolean = false;

  id!:number

  constructor(private productservice:ProductService, private router:Router, private routes:ActivatedRoute, private snackbar:SnackbarService) { }

  ngOnInit(): void {
    this.productform()
    this.oneditproduct()
    
  }

  productform(){

    this.productsform = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      price:new FormControl(null, [Validators.required]),
      category: new FormControl(null, [Validators.required]),
      inStock: new FormControl(null, [Validators.required]),
    })
  }

  
  onSubmit(){
    if(this.productsform.valid){
      let val = {...this.productsform.value, id:Date.now()}
      this.productservice.newproduct(val).subscribe(res =>{
        console.log(res)
        this.router.navigate(['/products'])
        this.snackbar.success(`Product with Id ${val.id} added successfully`)
      })
    }

  }

  oneditproduct(){
    let val = this.routes.snapshot.paramMap.get('id')!;

    this.productservice.fetchproductbyid(+val).subscribe(res =>{
      if(res){
        this.id = res.id
        this.isineditmode = true;
        this.productsform.patchValue(res)
      } 
    })
  }

  onUpdate(){
    if(this.productsform.valid){
      let val = {...this.productsform.value, id:this.id};

      this.productservice.updateproduct(val).subscribe(res =>{
        console.log(res)
        this.router.navigate(['/products'])
        this.snackbar.success(`Product with Id ${this.id} updated successfully`)
      })
    }
  }

}
