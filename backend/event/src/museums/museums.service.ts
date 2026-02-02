/**
 * The service that will call the API to get the museums data
 * @param {HttpService} httpService The HttpService instance
 * @returns {MuseumsDataDto} The museums data
 * @example
 * getMuseumsByCity('Toulouse', 'Augustins');
 */

import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { lastValueFrom } from 'rxjs';
import { MuseumsDataDto } from './museumsData.dto';

@Injectable()
export class MuseumService {
  private readonly url: string =
    'https://data.culture.gouv.fr/api/explore/v2.1/catalog/datasets/liste-et-localisation-des-musees-de-france/records?limit=20';

  constructor(private httpService: HttpService) {}
  /**
   * Get museums by city and/or keyword
   * @param city optional code postal only
   * @param keyword optional
   * @returns {MuseumsDataDto} The museums data
   */
  async getMuseumsByCity(
    city?: string,
    keyword?: string,
  ): Promise<MuseumsDataDto> {
    let queryString = '';

    if (keyword) {
      queryString += `&where=%22${keyword}%22`;
    }
    if (city) {
      queryString += `&refine=code_postal%3A${city}`;
    }

    const urlWithParams = this.url + queryString;

    const response = await lastValueFrom(this.httpService.get(urlWithParams));
    return response.data;
  }
}
