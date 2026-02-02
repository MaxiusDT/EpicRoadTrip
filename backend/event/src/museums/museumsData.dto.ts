/**
 * Data transfer object for museums data
 * @param {number} total_count The total count of museums
 * @param {ResultsDto[]} results The results of the museums
 */
export class MuseumsDataDto {
  readonly total_count: number;
  readonly results: ResultsDto[];
}

/**
 * Data transfer object for geolocalisation data
 * @param {number} lon The longitude
 * @param {number} lat The latitude
 */
export class GeolocalisationDto {
  readonly lon: number;
  readonly lat: number;
}

/**
 * Data transfer object for results data
 * multiple fields
 * @param {GeolocalisationDto} geolocalisation The geolocalisation data
 */
export class ResultsDto {
  readonly region_administrative: string;
  readonly departement: string;
  readonly identifiant_museofile: string;
  readonly commune: string;
  readonly nom_officiel_du_musee: string;
  readonly adresse: string;
  readonly lieu: string;
  readonly code_postal: string;
  readonly telephone: string;
  readonly url: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly ref_deps: string;
  readonly geolocalisation: GeolocalisationDto;
  readonly date_arrete_attribution_appellation: string;
}
