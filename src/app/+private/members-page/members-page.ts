import { Component, inject, OnInit } from '@angular/core';
import { MembersService } from './members-service';
import { FormsModule } from '@angular/forms';
import { BaseCrudPage } from '../../+shared/+base/base-crud-page';


@Component({
  selector: 'app-members-page',
  imports: [FormsModule],
  templateUrl: './members-page.html',
  styleUrl: './members-page.scss',
})
export class MembersPage extends BaseCrudPage<MemberItem> implements OnInit {
  [x: string]: any;
  ngOnInit(): void {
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
}
export interface MemberItem {
  id?: number;
  fullname: string;
  mobile: string;
  address: string;
}