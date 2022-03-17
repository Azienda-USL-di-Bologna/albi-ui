// export class Parameter {

//   private name: string;
//   private value: any;
    
//   private parameter: { 
//     key: string,
//     value: any,
//   }
 
// }
// export interface Parameter {
//   name: ParameterName,
//   value: any,

// }

export type Parameters = {
  [type in ParameterName]: any;
}

export enum ParameterName {
  showDetails="showDetails"
}
