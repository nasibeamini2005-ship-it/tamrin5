import { Injectable } from '@angular/core';
import { MemberItem } from './members-page';

@Injectable({
  providedIn: 'root',
})
export class MembersService {

  private data: MemberItem[] = [
    { id: 110, fullname: 'نگار احدی', mobile: '09064447584', address: 'همدان' },
    { id: 111, fullname: 'بهار یاوری', mobile: '09185684147', address: 'تهران' },
    { id: 112, fullname: 'سحر بهمنی', mobile: '09945688798', address: 'یزد' },
    { id: 113, fullname: 'مونا محمدی', mobile: '09184458498', address: 'کرمان' },
    { id: 114, fullname: 'سنا حسنی', mobile: '09946572545', address: 'مشهد' }

  ];
  list() {
    return [...this.data]
  }
  add(item: MemberItem) {
    this.data.push(item);
  }

  edit(item: MemberItem) {
    const index = this.data.findIndex(m => m.id == item.id);
    if (index != -1) {
      this.data[index].fullname = item.fullname;
      this.data[index].mobile = item.mobile;
      this.data[index].address = item.address;
    }
  }
  remove(item: MemberItem) {
    const index = this.data.findIndex(m => m.id == item.id);
    if (index != -1) {
      this.data = this.data.filter(m => m.id != item.id);
    }
  }
}
