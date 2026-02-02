/*
 * Data transfer object for geocodage_xy data
 * multiple fields
 * @param {number} lon The longitude data
 * @param {number} lat The latitude data
 *  */
export class GeocodageXyDto {
  readonly lon: number;
  readonly lat: number;
}
/**
 * Enum for DisciplineDominanteDto
 */
export enum DisciplineDominanteDto {
  Musique = 'Musique',
  SpectacleVivant = 'Spectacle vivant',
  CinemaAudiovisuel = 'Cinéma, audiovisuel',
  ArtsVisuelsArtsNumeriques = 'Arts visuels, arts numériques',
  LivreEtLitterature = 'Livre et littérature',
  Pluridisciplinaire = 'Pluridisciplinaire',
}
/**
 * Data transfer object for results data
 * multiple fields
 * @param {GeocodageXyDto} geocodage_xy The geocodage_xy data
 */
export class ResultDto {
  readonly nom_du_festival: string;
  readonly envergure_territoriale: string | null;
  readonly region_principale_de_deroulement: string;
  readonly departement_principal_de_deroulement: string;
  readonly commune_principale_de_deroulement: string;
  readonly code_postal_de_la_commune_principale_de_deroulement: string;
  readonly code_insee_commune: string;
  readonly code_insee_epci_collage_en_valeur: string;
  readonly libelle_epci_collage_en_valeur: string;
  readonly numero_de_voie: string | null;
  readonly type_de_voie_rue_avenue_boulevard_etc: string | null;
  readonly nom_de_la_voie: string | null;
  readonly adresse_postale: string | null;
  readonly complement_d_adresse_facultatif: string | null;
  readonly site_internet_du_festival: string;
  readonly adresse_e_mail: string | null;
  readonly decennie_de_creation_du_festival: string | null;
  readonly annee_de_creation_du_festival: string | null;
  readonly discipline_dominante: DisciplineDominanteDto;
  readonly sous_categorie_spectacle_vivant: null;
  readonly sous_categorie_musique: null;
  readonly sous_categorie_musique_cnm: null;
  readonly sous_categorie_cinema_et_audiovisuel: string | null;
  readonly sous_categorie_arts_visuels_et_arts_numeriques: null;
  readonly sous_categorie_livre_et_litterature: null;
  readonly periode_principale_de_deroulement_du_festival: string;
  readonly identifiant_agence_a: null;
  readonly identifiant: string;
  readonly geocodage_xy: GeocodageXyDto;
  readonly identifiant_cnm: null;
}

/**
 * Data transfer object for festivals data
 * @param {number} total_count The total count of festivals
 * @param {ResultDto[]} results The results of the festivals
 */
export class FestivalsDataDto {
  readonly total_count: number;
  readonly results: ResultDto[];
}
