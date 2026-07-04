export interface Job {id:string;name:string;type:string;status:string;priority:number;attempts:number;createdAt:string;queue?:{name:string};worker?:{name:string}}
