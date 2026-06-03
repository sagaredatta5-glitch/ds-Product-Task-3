

export interface Iprod{
    id: string;
    name: string;
    content: string;
    price: number;
    imgUrl: string;
}

export interface Ires<T>{
    msg:string;
    data:T
}