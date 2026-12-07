export class Contact {
  _id?: string;
  username: string = '';
  email: string = '';
  telephone: {
    mobile: string;
    home: string;
  } = { mobile: '', home: '' }; // Инициализируем объект, чтобы избежать ошибок
}