import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Event} from "../entities/event.entity";
import {environment} from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor(private httpClient: HttpClient) { }

  public findAllByCity(city: string, keyword: string): Observable<Event> {
    return this.httpClient.get<Event>("/events?city=" + city + "&keyword=" + keyword);
  }
}
