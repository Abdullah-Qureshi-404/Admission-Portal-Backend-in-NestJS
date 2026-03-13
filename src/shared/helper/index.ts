export function throwError(message:string,code:number){
    let err = new Error(message);
    (err as any).code = code;
    (err as any).success = false;
    throw err;
}