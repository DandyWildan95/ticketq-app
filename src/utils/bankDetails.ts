export interface BankDetails {
  name: string;
  accountNumber: string;
  accountName: string;
  amount: string;
}

export const getBankDetails = (selectedBank: string): BankDetails => {
  switch (selectedBank) {
    case 'BCA':
      return {
        name: 'Bank Central Asia',
        accountNumber: '8944553',
        accountName: 'PT.Quetiket',
        amount: 'Rp 1,828,000'
      };
    case 'Mandiri':
      return {
        name: 'Bank Mandiri',
        accountNumber: '8944553',
        accountName: 'PT.Quetiket',
        amount: 'Rp 1,828,000'
      };
    case 'BNI':
      return {
        name: 'Bank Negara Indonesia',
        accountNumber: '0987654321',
        accountName: 'PT.Quetiket',
        amount: 'Rp 1,828,000'
      };
    default:
      return {
        name: 'Bank Central Asia',
        accountNumber: '8944553',
        accountName: 'PT.Quetiket',
        amount: 'Rp 1,828,000'
      };
  }
};