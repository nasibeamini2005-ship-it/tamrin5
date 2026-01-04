import { Injectable } from '@angular/core';
import { MemberItem } from './members-page';
import { BaseService } from '../../+shared/+base/base-service';

@Injectable({
  providedIn: 'root',
})
export class MembersService extends BaseService<MemberItem> {
  override data: MemberItem[] = [
    { id: 110, fullname: 'نگار احدی', mobile: '09064447584', address: 'همدان' },
    { id: 111, fullname: 'بهار یاوری', mobile: '09185684147', address: 'تهران' },
    { id: 112, fullname: 'سحر بهمنی', mobile: '09945688798', address: 'یزد' },
    { id: 113, fullname: 'مونا محمدی', mobile: '09184458498', address: 'کرمان' },
    { id: 114, fullname: 'سنا حسنی', mobile: '09946572545', address: 'مشهد' }

  ];
  override update(destination: MemberItem, source: MemberItem): void {
    destination.fullname = source.fullname;
    destination.mobile = source.mobile;
    destination.address = source.address;
  }
}