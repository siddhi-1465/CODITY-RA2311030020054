export const formatDuration=(ms?:number)=>ms==null?"—":ms<1000?`${ms} ms`:`${(ms/1000).toFixed(2)} s`;
