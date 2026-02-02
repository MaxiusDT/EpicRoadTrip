import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
// import { AxiosRequestConfig } from 'axios';
import { lastValueFrom } from 'rxjs';
import { FestivalsDataDto } from './festivalsData.dto';

/**
 * The service that will call the API to get the festivals data
 * @param {HttpService} httpService The HttpService instance
 * @returns {FestivalsDataDto} The festivals data
 */
@Injectable()
export class FestivalService {
  private readonly url: string =
    'https://data.culture.gouv.fr/api/explore/v2.1/catalog/datasets/festivals-global-festivals-_-pl/records?limit=20';

  constructor(private httpService: HttpService) {}
  /**
   * Get festivals by city /or  keyword
   * @param city optional code postal only
   * @param keyword optional
   * @returns {FestivalsDataDto} The festivals data
   */
  async getFestivalsByCity(
    city?: string,
    keyword?: string,
  ): Promise<FestivalsDataDto> {
    let queryString = '';

    if (keyword) {
      queryString += `&where="${keyword}"`;
    }
    if (city) {
      queryString += `&refine=code_postal_de_la_commune_principale_de_deroulement%3A${city}`;
    }

    const urlWithParams = this.url + queryString;

    const response = await lastValueFrom(this.httpService.get(urlWithParams));
    return response.data;
  }
}
