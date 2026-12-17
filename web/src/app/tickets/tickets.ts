import { Component, inject, OnInit, signal } from '@angular/core';
import { Ticket, TicketService } from '../ticket.service';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [FormsModule],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets implements OnInit{
  private api = inject(TicketService)
  tickets = signal<Ticket[]>([]);
  error = signal("");
  title = "";
  description = "";
  ngOnInit(): void {
    this.load()
  }

  load() {
    this.api.list().subscribe({
      next: (list) => this.tickets.set(list),
      error: () => this.error.set("Could not load tickets. Is the API running on port 3000?")
    })
  }

  add() {
    if (!this.title.trim()) return;
    this.api.create(this.title, this.description).subscribe({
      next: (t) => {
        this.tickets.update((list) => [t, ...list]);
        this.title = "";
        this.description = "";
      },
      error: (e) => this.error.set(e.error?.error ?? "Could not create the ticket")
    })
  }
}
