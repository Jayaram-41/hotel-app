import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private apiUrl="http://localhost:3001";
  private reservations: Reservation[]=[];

  constructor(private http:HttpClient){

  }

  getReservations(): Observable<Reservation[]>{
    return this.http.get<Reservation[]>(this.apiUrl+"/reservations");
  }
  getReservation(id : string):Observable<Reservation>{
     return this.http.get<Reservation>(this.apiUrl+"/reservations/"+id);
  }
  addReservation(reservation: Reservation): void{
    reservation.id=Date.now().toString();
    this.reservations.push(reservation);
    
  }
  deleteReservation(id:String):void{
    let index= this.reservations.findIndex(res=>res.id===id);
    this.reservations.splice(index,1);
    
  }
  updateReservation(id:String,updatedReservation:Reservation):void{
    let index=this.reservations.findIndex(res=>res.id===id);
    this.reservations[index]=updatedReservation;

    }
}
