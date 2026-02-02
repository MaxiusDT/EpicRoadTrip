import { Test, TestingModule } from '@nestjs/testing';
import { MuseumService } from './museums.service';
import { HttpService } from '@nestjs/axios';
import { AxiosResponse } from 'axios';
import { of } from 'rxjs';

describe('MuseumService', () => {
  let service: MuseumService;
  let httpService: jest.Mocked<HttpService>;

  beforeEach(async () => {
    const mockHttpService = {
      get: jest.fn(),
    } as unknown as jest.Mocked<HttpService>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MuseumService,
        {
          provide: HttpService,
          useValue: mockHttpService,
        },
      ],
    }).compile();

    service = module.get<MuseumService>(MuseumService);
    httpService = module.get<HttpService>(
      HttpService,
    ) as jest.Mocked<HttpService>;
    jest
      .spyOn(httpService, 'get')
      .mockImplementation(
        () => of({ data: { records: [] } } as AxiosResponse) as any,
      );
  });

  it('should form the correct URL for city and keyword search', async () => {
    const city = '31000';
    const keyword = 'Augustins';
    const expectedUrl =
      'https://data.culture.gouv.fr/api/explore/v2.1/catalog/datasets/liste-et-localisation-des-musees-de-france/records?limit=20&where=%22Augustins%22&refine=code_postal%3A31000';

    await service.getMuseumsByCity(city, keyword);

    expect(httpService.get).toHaveBeenCalledWith(expectedUrl);
  });
});

// Test d'intégration réel utilisant le vrai HttpService pour effectuer un véritable appel à l'API
describe('Real Integration', () => {
  let realService: MuseumService;
  let realHttpService: HttpService;

  beforeEach(() => {
    realHttpService = new HttpService();
    realService = new MuseumService(realHttpService);
  });

  it('should return a list of museums', async () => {
    const museums = await realService.getMuseumsByCity('31000', 'Augustins');
    expect(museums).toBeDefined();
    expect(museums).toHaveProperty('total_count');
    expect(museums.total_count).toBe(1);
    expect(museums.results.length).toBe(1);
    expect(museums.results[0].nom_officiel_du_musee).toBe(
      'musée des Augustins',
    );
  });
});
