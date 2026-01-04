import { Component, inject, OnInit } from '@angular/core';
import { BooksService } from './books-service';
import { FormsModule } from '@angular/forms';
import { Thing } from '../../+shared/+base/base-thing';
import { BaseCrudPage } from '../../+shared/+base/base-crud-page';
import { BaseCrudComponent, Column } from "../../+shared/+base/base-crud-component/base-crud-component";


@Component({
  selector: 'app-books-page',
  imports: [FormsModule, BaseCrudComponent],
  templateUrl: './books-page.html',
  styleUrl: './books-page.scss',
})
export class BooksPage extends BaseCrudPage<BookItem> implements OnInit {

  ngOnInit(): void {
     this.item = {
      title: '',
      writer: '',
      publisher: '',
      price: 0
    }
    this.dataRefresh();
  }
  override setServise = inject(BooksService);
  override addPrepair(): void {
    this.item = {
      title: '',
      writer: '',
      publisher: '',
      price: 0
    }
  }
  booksColumns: Column[] = [
    { title: 'شناسه', field: 'id' },
    { title: 'عنوان', field: 'title' },
    { title: 'نویسنده', field: 'writer' },
    { title: 'ناشر', field: 'publisher' },
    { title: 'قیمت', field: 'price' },
  ];
}

export interface BookItem extends Thing {
  title: string;
  writer: string;
  publisher: string;
  price?: number;
}