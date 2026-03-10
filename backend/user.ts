import { Entity ,Timestamp} from "typeorm";
@Entity()
export class User{
    name!:string;
    secret!:string;
    checkin!:string;
}
