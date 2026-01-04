import { Injectable } from '@angular/core';
import { BookItem } from './books-page';
import { BaseService } from '../../+shared/+base/base-service';

@Injectable({
  providedIn: 'root',
})
export class BooksService extends BaseService<BookItem> {
  override data: BookItem[] = [
    { id: 1, title: 'معماری کامپیوتر', writer: 'هادی یوسفی', publisher: 'پوران پژوهش', price: 549000 },
    { id: 2, title: 'زبان تخصصی کامپیوتر', writer: 'بابک کاظم ارگی', publisher: 'مدرسان شریف', price: 41000 },
    { id: 3, title: 'Python', writer: 'حمید رضا طالبی', publisher: 'دیباگران تهران', price: 220000 },
    { id: 4, title: 'برنامه نویسی به زبان C', writer: 'عین الله جعفرنژاد‌قمی', publisher: 'علوم رایانه', price: 650000 },
    { id: 5, title: 'برنامه‌نویسی به زبان ++C', writer: 'عین الله جعفرنژاد‌قمی', publisher: 'علوم رایانه', price: 500000 },
    { id: 7, title: 'مدارهای منطقی', writer: 'موریس مانو', publisher: 'مرکز نشر دانشگاهی', price: 450000 }
  ];
  override update(destination: BookItem, source: BookItem): void {
    destination.title = source.title;
    destination.writer = source.writer;
    destination.publisher = source.publisher;
    destination.price = source.price;
  }
}
