import {Component, OnInit} from '@angular/core';
import * as Leaflet from 'leaflet';
import {IconOptions} from 'leaflet';
import {LeafletModule} from "@asymmetrik/ngx-leaflet";
import {ActivatedRoute} from "@angular/router";
import {Event} from "../../entities/event.entity";
import {NgForOf} from "@angular/common";
import {EventService} from "../../services/event.service";
import {MatFormField, MatFormFieldModule} from "@angular/material/form-field";
import {MatInput, MatInputModule} from "@angular/material/input";
import {MatSelectModule} from "@angular/material/select";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [
    LeafletModule,
    NgForOf,
    MatFormField,
    MatInput,
    MatFormFieldModule, MatInputModule, MatSelectModule, FormsModule
  ],
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css']
})
export class MapComponent implements OnInit {

  options!: Leaflet.MapOptions;
  map!: Leaflet.Map;

  filter: string = ""

  events?: Event;

  constructor(private route: ActivatedRoute, private eventService: EventService) {
  }

  ngOnInit(): void {

    this.initializeMapOptions();
  }

  initializeMapOptions(): void {
    this.options = {
      layers: [
        new Leaflet.TileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors'
        })
      ],
      zoom: 6,
      center: new Leaflet.LatLng(46.9019722, 2.4166195)
    };
  }

  onMapReady(map: Leaflet.Map): void {
    this.map = map;

    this.retrieveEvent("")
    this.addMarker();
  }

  retrieveEvent(filter: string) {

    this.route.params.subscribe(params => {
      if (params['city']) {
        this.eventService.findAllByCity(params['city'], filter).subscribe({
          next: (values: Event) => {
            this.events = values
            this.addMarkerEvent()
          }
        })
      }
    });
  }

  addMarker(): void {

    let customIconDepart: IconOptions = {
      iconUrl: "/assets/svg/map-marker-depart.svg",
      iconSize: [40, 40]
    }

    let myIconDepart = Leaflet.icon(customIconDepart);

    let iconOptionsDepart = {
      title: "company name",
      draggable: false,
      icon: myIconDepart
    }

    let customIconArrive: IconOptions = {
      iconUrl: "/assets/svg/map-marker-arrive.svg",
      iconSize: [40, 40]
    }

    let myIconArrive = Leaflet.icon(customIconArrive);

    let iconOptionsArrive = {
      title: "company name",
      draggable: false,
      icon: myIconArrive
    }

    this.route.params.subscribe(params => {
      if (params['places']) {
        const coordonnees: Array<string> = params['places'].split("/").map((item: string) => item.split(","))

        const depart = new Leaflet.Marker(
          [parseFloat(coordonnees[0][0]), parseFloat(coordonnees[0][1])],
          iconOptionsDepart).addTo(this.map);
        depart.bindPopup('Départ !');

        const arrive = new Leaflet.Marker(
          [parseFloat(coordonnees[1][0]), parseFloat(coordonnees[1][1])],
          iconOptionsArrive).addTo(this.map);
        arrive.bindPopup('Arrivé !');
      }
    });

  }

  private addMarkerEvent() {
    let iconOptions: IconOptions = {
      iconUrl: "/assets/svg/map-marker-event.svg",
      iconSize: [40, 40]
    }

    let icon = Leaflet.icon(iconOptions);

    let iconOptionsEvent = {
      title: "company name",
      draggable: false,
      icon: icon
    }

    // Affichage des festivals
    this.events?.festivals?.results.map((e) => {

      const marker = new Leaflet.Marker(
        [e.geocodage_xy.lat, e.geocodage_xy.lon],
        iconOptionsEvent).addTo(this.map);
      marker.bindPopup(e.nom_du_festival);
    })

    let iconOptionsMuseum: IconOptions = {
      iconUrl: "/assets/svg/map-marker-museum.svg",
      iconSize: [40, 40]
    }

    let iconMuse = Leaflet.icon(iconOptionsMuseum);

    let iconOptionsEventMuse = {
      title: "company name",
      draggable: false,
      icon: iconMuse
    }

    // Affichage des Museum
    this.events?.museums?.results.map((e) => {

      const marker = new Leaflet.Marker(
        [e.geolocalisation.lat, e.geolocalisation.lon],
        iconOptionsEventMuse).addTo(this.map);
      marker.bindPopup(e.nom_officiel_du_musee);
    })


  }

  filterData($event: any) {
    this.retrieveEvent($event)
  }
}
