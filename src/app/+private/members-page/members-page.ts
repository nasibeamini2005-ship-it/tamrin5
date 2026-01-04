import { Component, inject, OnInit } from '@angular/core';
import { MembersService } from './members-service';
import { FormsModule } from '@angular/forms';
import { BaseCrudPage } from '../../+shared/+base/base-crud-page';
import { BaseCrudComponent } from "../../+shared/+base/base-crud-component/base-crud-component";


@Component({
  selector: 'app-members-page',
  imports: [FormsModule, BaseCrudComponent],
  templateUrl: './members-page.html',
  styleUrl: './members-page.scss',
})
export class MembersPage extends BaseCrudPage<MemberItem> implements OnInit {
  [x: string]: any;
  ngOnInit(): void {
      this.item = {
      fullname: '',
      mobile: '',
      address: ''
    }
    this.dataRefresh();
  
  }
  override setServise = inject(MembersService);
  override addPrepair(): void {
    this.item = {
      fullname: '',
      mobile: '',
      address: ''
    }
  }
  membersColumns = [
    { title: 'شناسه', field: 'id' },
    { title: 'نام و نام خانوادگی', field: 'fullname' },
    { title: 'موبایل', field: 'mobile' },
    { title: 'آدرس', field: 'address' },
  ];
}
export interface MemberItem {
  id?: number;
  fullname: string;
  mobile: string;
  address: string;
}