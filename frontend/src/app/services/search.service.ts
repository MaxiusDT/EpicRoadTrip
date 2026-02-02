import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Search} from "../interfaces/Search";
import {Observable} from "rxjs";
import {Trip} from "../entities/trip.entity";

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  constructor(private http: HttpClient) {
  }

  public saveSearch(search: any): Observable<Search> {
    return this.http.post<Search>("/search", search)
  }

  public findAllSearchByUserId(userId: number): Observable<Array<Search>> {
    return this.http.get<Array<Search>>("/search/findAllByUserId/" + userId);
  }

  public remove(searchId: any): Observable<void> {
    return this.http.delete<void>("/search/" + searchId);
  }

  share(valueElement: string, search: any): Observable<any> {

    return this.http.post("/search/share", { mail: valueElement, search: search });
  }
}
