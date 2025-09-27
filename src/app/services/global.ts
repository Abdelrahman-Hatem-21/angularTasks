import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Global {

  constructor(public http:HttpClient){

  }
  // getPosts():Observable<any>{
  //   return this.http.get('https://jsonplaceholder.typicode.com/posts')
  // }
  getPosts():Observable<any>{
    return this.http.get('https://dummyjson.com/products')
  }
  getSinglePost(id:any):Observable<any>{
    return this.http.get(`https://dummyjson.com/products/${id}`)
  }
}
