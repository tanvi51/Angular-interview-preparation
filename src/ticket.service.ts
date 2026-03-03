import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, pipe, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  constructor(private http:HttpClient) {}

  getPosts():Observable<any[]>{
      return this.http.get<any[]>("https://jsonplaceholder.typicode.com/posts")
      .pipe(map((data:any)=>data.slice(0,5)),
      catchError((error)=>{
        return throwError(()=>"Error Fetching Data");
      })
    )
  }
}
function data(this: any, value: any[], index: number): unknown {
  throw new Error('Function not implemented.');
}

