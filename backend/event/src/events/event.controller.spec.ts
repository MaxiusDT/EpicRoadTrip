import { Test, TestingModule } from '@nestjs/testing';
import { EventController } from './event.controller';
import { EventService, EventType } from './event.service';
import { MuseumsDataDto } from '../museums/museumsData.dto';
import { FestivalsDataDto } from '../festivals/festivalsData.dto';

describe('EventController', () => {
  let controller: EventController;
  let eventService: EventService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventController],
      providers: [
        {
          provide: EventService,
          useValue: {
            getEvents: jest.fn(),
            getFestivals: jest.fn(),
            getMuseums: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<EventController>(EventController);
    eventService = module.get<EventService>(EventService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getEvents', () => {
    it('should call eventService.getEvents with the correct parameters and return the data', async () => {
      const mockData = { city: '75001', keyword: 'art' };
      const mockResult = {
        festivals: {
          total_count: 3,
          results: [
            {
              nom_du_festival: 'Fotofever',
              envergure_territoriale: null,
              region_principale_de_deroulement: 'Île-de-France',
              departement_principal_de_deroulement: 'Paris',
              commune_principale_de_deroulement: 'Paris',
              code_postal_de_la_commune_principale_de_deroulement: '75001',
              code_insee_commune: '75056',
              code_insee_epci_collage_en_valeur: '200054781',
              libelle_epci_collage_en_valeur: 'Métropole du Grand Paris',
              numero_de_voie: null,
              type_de_voie_rue_avenue_boulevard_etc: null,
              nom_de_la_voie: null,
              adresse_postale: null,
              complement_d_adresse_facultatif: null,
              site_internet_du_festival: 'https://www.fotofever.com/',
              adresse_e_mail: null,
              decennie_de_creation_du_festival: '2010 et après',
              annee_de_creation_du_festival: '2011',
              discipline_dominante: 'Arts visuels, arts numériques',
              sous_categorie_spectacle_vivant: null,
              sous_categorie_musique: null,
              sous_categorie_musique_cnm: null,
              sous_categorie_cinema_et_audiovisuel: null,
              sous_categorie_arts_visuels_et_arts_numeriques: null,
              sous_categorie_livre_et_litterature: null,
              periode_principale_de_deroulement_du_festival:
                'Avant-saison (1er janvier - 20 juin)',
              identifiant_agence_a: null,
              identifiant: 'FEST_75101_4714',
              geocodage_xy: {
                lon: 2.33629344655,
                lat: 48.8626304852,
              },
              identifiant_cnm: null,
            },
          ],
        },
        museums: {
          total_count: 1,
          results: [
            {
              region_administrative: 'Île-de-France',
              departement: 'Paris',
              identifiant_museofile: 'M5021',
              commune: 'Paris',
              nom_officiel_du_musee:
                'musée des arts décoratifs (Union centrale des arts décoratifs)',
              adresse: '107, rue de Rivoli',
              lieu: 'Palais du Louvre',
              code_postal: '75001',
              telephone: '01 44 55 57 50',
              url: 'madparis.fr/francais',
              latitude: 48.863218,
              longitude: 2.3333,
              ref_deps: '7510102',
              geolocalisation: {
                lon: 2.3333,
                lat: 48.863218,
              },
              date_arrete_attribution_appellation: '2002-01-06',
            },
          ],
        },
      };

      jest
        .spyOn(eventService, 'getEvents')
        .mockResolvedValue(mockResult as EventType);

      const result = await controller.getEvents(mockData);

      expect(eventService.getEvents).toHaveBeenCalledWith('75001', 'art');
      expect(result).toEqual(mockResult);
    });
  });

  describe('getFestivals', () => {
    it('should return the festivals data for the specified city and keyword', async () => {
      const mockData = { city: '75001', keyword: 'music' };
      const mockResult = {
        total_count: 1,
        results: [
          {
            nom_du_festival: 'Fotofever',
            envergure_territoriale: null,
            region_principale_de_deroulement: 'Île-de-France',
            departement_principal_de_deroulement: 'Paris',
            commune_principale_de_deroulement: 'Paris',
            code_postal_de_la_commune_principale_de_deroulement: '75001',
            code_insee_commune: '75056',
            code_insee_epci_collage_en_valeur: '200054781',
            libelle_epci_collage_en_valeur: 'Métropole du Grand Paris',
            numero_de_voie: null,
            type_de_voie_rue_avenue_boulevard_etc: null,
            nom_de_la_voie: null,
            adresse_postale: null,
            complement_d_adresse_facultatif: null,
            site_internet_du_festival: 'https://www.fotofever.com/',
            adresse_e_mail: null,
            decennie_de_creation_du_festival: '2010 et après',
            annee_de_creation_du_festival: '2011',
            discipline_dominante: 'Arts visuels, arts numériques',
            sous_categorie_spectacle_vivant: null,
            sous_categorie_musique: null,
            sous_categorie_musique_cnm: null,
            sous_categorie_cinema_et_audiovisuel: null,
            sous_categorie_arts_visuels_et_arts_numeriques: null,
            sous_categorie_livre_et_litterature: null,
            periode_principale_de_deroulement_du_festival:
              'Avant-saison (1er janvier - 20 juin)',
            identifiant_agence_a: null,
            identifiant: 'FEST_75101_4714',
            geocodage_xy: {
              lon: 2.33629344655,
              lat: 48.8626304852,
            },
            identifiant_cnm: null,
          },
        ],
      };

      jest
        .spyOn(eventService, 'getFestivals')
        .mockResolvedValue(mockResult as FestivalsDataDto);

      const result = await controller.getFestivals(mockData);

      expect(eventService.getFestivals).toHaveBeenCalledWith('75001', 'music');
      expect(result).toEqual(mockResult);
    });
  });

  describe('getMuseums', () => {
    it('should return the museums data for the specified city and keyword', async () => {
      const mockData = { city: '75001', keyword: 'history' };
      const mockResult = {
        total_count: 1,
        results: [
          {
            region_administrative: 'Île-de-France',
            departement: 'Paris',
            identifiant_museofile: 'M5021',
            commune: 'Paris',
            nom_officiel_du_musee:
              'musée des arts décoratifs (Union centrale des arts décoratifs)',
            adresse: '107, rue de Rivoli',
            lieu: 'Palais du Louvre',
            code_postal: '75001',
            telephone: '01 44 55 57 50',
            url: 'madparis.fr/francais',
            latitude: 48.863218,
            longitude: 2.3333,
            ref_deps: '7510102',
            geolocalisation: {
              lon: 2.3333,
              lat: 48.863218,
            },
            date_arrete_attribution_appellation: '2002-01-06',
          },
        ],
      };

      jest
        .spyOn(eventService, 'getMuseums')
        .mockResolvedValue(mockResult as MuseumsDataDto);

      const result = await controller.getMuseums(mockData);

      expect(eventService.getMuseums).toHaveBeenCalledWith('75001', 'history');
      expect(result).toEqual(mockResult);
    });
  });
});
