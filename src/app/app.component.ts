import { Component, OnInit, VERSION } from '@angular/core';
interface Account {
  accountNo: string;
  branch: string;
  balance: number;
  amount: number;
  isEdit: boolean;
}
@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: [ './app.component.css' ]
})
export class AppComponent  implements OnInit {

  accounts: Account[] = [];
  totalAmount = 0;

  ngOnInit() {
    this.accounts = [
      {
        accountNo: 'ACC001',
        branch: 'Chennai',
        balance: 50000,
        amount: 0,
        isEdit: false
      },
      {
        accountNo: 'ACC002',
        branch: 'Madurai',
        balance: 75000,
        amount: 0,
        isEdit: false
      },
      {
        accountNo: 'ACC003',
        branch: 'Coimbatore',
        balance: 30000,
        amount: 0,
        isEdit: false
      }
    ];
  }

  enableEdit(row: Account) {
    row.isEdit = true;
  }

  calculateTotal() {
    this.totalAmount = this.accounts
      .reduce((sum, row) => sum + (Number(row.amount) || 0), 0);
  }
}