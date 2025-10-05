export interface Subject {
  _id?: string;
  title: string;
  name?:string;
  code?: string;
  semester: string; // semester id
  createdAt?: string;
  updatedAt?: string;
}
