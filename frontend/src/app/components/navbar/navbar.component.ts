import {Component, OnInit} from '@angular/core';
import {RouterLink} from "@angular/router";
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {NgForOf, NgIf, NgOptimizedImage} from "@angular/common";
import {AuthService} from "../../services/auth.service";
import {Token} from "../../interfaces/Token";

interface ItemLink {
  link: string
  loggedNeed: boolean | undefined
  title: string,
  icon: any
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    MatIconButton,
    MatIcon,
    MatButton,
    NgOptimizedImage,
    NgForOf,
    NgIf
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {

  isConnected: boolean = false;

  itemLinks: Array<ItemLink> = [
    {
      link: "/",
      title: "Accueil",
      loggedNeed: undefined,
      icon: "assets/svg/data-center-asset-overview-svgrepo-com.svg"
    },
    {
      link: "/signup",
      title: "Créer un compte",
      loggedNeed: false,
      icon: "assets/svg/export-svgrepo-com.svg"
    },
    {
      link: "/login",
      title: "Me connecter",
      loggedNeed: false,
      icon: "assets/svg/login-3-svgrepo-com.svg"
    },
    {
      link: "/bookings",
      title: "Mes réservations",
      loggedNeed: true,
      icon: "assets/svg/air-booking-ticket-tickets-tourism-transportation-svgrepo-com.svg"
    },
    {
      link: "/logout",
      title: "Me deconnecter",
      loggedNeed: true,
      icon: "assets/svg/logout-3-svgrepo-com.svg"
    },
  ]

  open: boolean = false
  token: Token | null = null;

  constructor(private authService: AuthService) {

  }

  ngOnInit(): void {
    const tmp: Token | null = this.authService.getDecodedToken()
    if (tmp === null) {
      this.isConnected = false;
      this.token = null
    } else {
      this.isConnected = true;
      this.token = tmp
    }
  }

  toggleNav(): void {
    this.open = !this.open
  }

  close(): void {
    this.open = false
  }

  getListLink() {
    return this.itemLinks.filter((value: ItemLink) => {
      return value.loggedNeed === undefined || value.loggedNeed === this.isConnected;
    });
  }
}
