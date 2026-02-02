import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { of } from 'rxjs';
import { AxiosResponse } from 'axios';
import { FestivalService } from './festivals.service';

describe('FestivalService', () => {
  let service: FestivalService;
  let httpService: jest.Mocked<HttpService>;

  beforeEach(async () => {
    const mockHttpService = {
      get: jest.fn(),
    } as unknown as jest.Mocked<HttpService>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FestivalService,
        {
          provide: HttpService,
          useValue: mockHttpService,
        },
      ],
    }).compile();

    service = module.get<FestivalService>(FestivalService);
    httpService = module.get<HttpService>(
      HttpService,
    ) as jest.Mocked<HttpService>;
    jest
      .spyOn(httpService, 'get')
      .mockImplementation(
        () => of({ data: { records: [] } } as AxiosResponse) as any,
      );
  });

  // Les tests suivants vérifient si la méthode getFestivalsByCity forme correctement l'URL avec les paramètres attendus
  it('should form the correct URL for city and keyword search', async () => {
    const city = '31000';
    const keyword = 'Cinéma';
    const expectedUrl =
      'https://data.culture.gouv.fr/api/explore/v2.1/catalog/datasets/festivals-global-festivals-_-pl/records?limit=20&where="Cinéma"&refine=code_postal_de_la_commune_principale_de_deroulement%3A31000';
    const expectedUrl2 = `https://data.culture.gouv.fr/api/explore/v2.1/catalog/datasets/festivals-global-festivals-_-pl/records?limit=20&where="Cinéma italien"&refine=code_postal_de_la_commune_principale_de_deroulement%3A31000`;

    await service.getFestivalsByCity(city, keyword);

    expect(httpService.get).toHaveBeenCalledWith(expectedUrl || expectedUrl2);
  });
});

// Test d'intégration réel utilisant le vrai HttpService pour effectuer un véritable appel à l'API
describe('Real Integration', () => {
  let realService: FestivalService;
  let realHttpService: HttpService;

  beforeEach(() => {
    realHttpService = new HttpService();
    realService = new FestivalService(realHttpService);
  });

  it('should return expected festival data for "Toulouse" and "italien"', async () => {
    const city = '31000';
    const keyword = 'Cinéma italien';

    const result = await realService.getFestivalsByCity(city, keyword);
    expect(result).toBeDefined();
    expect(result.total_count).toBe(1);
    expect(result.results).toBeInstanceOf(Array);
    expect(result.results).toHaveLength(1);
    const festival = result.results[0];
    expect(festival.nom_du_festival).toBe(
      'Rencontres du cinéma italien à Toulouse',
    );
    // Effectuez plus de vérifications selon les données attendues
  });
});
