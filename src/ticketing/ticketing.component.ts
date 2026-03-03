import { Component } from '@angular/core';
import { TicketService } from '../ticket.service';

@Component({
  selector: 'app-ticketing',
  imports: [],
  templateUrl: './ticketing.component.html',
  styleUrl: './ticketing.component.scss'
})
export class TicketingComponent {
  posts: any[] = [];
  constructor(private ticketService:TicketService){

  }

  ngOnInit(){
    this.ticketService.getPosts().subscribe(data=>{
      this.posts=data;
      console.log(this.posts);
    })
  }
}
