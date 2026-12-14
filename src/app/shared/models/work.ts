export interface Work {
  key: string;
  title: string;
  description?: string | {type: string, value: string};
  subjects?:string[];
    covers?:number[];
    authors?:{
    author:{key: string };
    type: {key: string };
  }[];

}
