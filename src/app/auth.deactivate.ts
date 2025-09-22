import { Observable } from "rxjs";

export interface canComponentDeactivate{
    canDeactivate:()=>boolean|Observable<boolean>|Promise<boolean>
}