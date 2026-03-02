import { Component, OnInit } from '@angular/core';
import { Product } from '../model/interface';
import { ProductService } from '../product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from 'src/app/shared/components/getconfirm/getconfirm.component';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent implements OnInit {
  productobj!: Product;

  id!: number;
  constructor(
    private productservice: ProductService,
    private routes: ActivatedRoute,
    private dialog: MatDialog,
    private snackbar:SnackbarService,
    private router:Router,
  ) {}

  ngOnInit(): void {
    this.singleproduct();
  }

  singleproduct() {
    let val = this.routes.snapshot.paramMap.get('id')!;

    this.productservice.fetchproductbyid(+val).subscribe((res) => {
      this.productobj = res;
      this.id = res.id;
    });
  }

  onRemove() {
    let matconfig = new MatDialogConfig();
    matconfig.data = 'Are you sure you want to remove this product?';
    matconfig.width = '400px';

    this.dialog
      .open(GetconfirmComponent, matconfig)
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.productservice.removeproduct(this.id).subscribe((res) => {
            console.log(res);
            this.router.navigate(['/products'])
            this.snackbar.success(`product with Id ${res.id} removed successfully`)
          });
        }
      });
  }
}
