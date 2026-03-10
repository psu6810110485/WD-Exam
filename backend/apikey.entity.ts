import { Entity } from 'typeorm';

@Entity()
export class ApiUse{
    User!:string;
    canRead!:Boolean;
}