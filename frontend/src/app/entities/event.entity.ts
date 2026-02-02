export interface Event {
  festivals: {
    total_count: number,
    results: Array<{
      nom_du_festival: string,
      region_principale_de_deroulement: string,
      departement_principal_de_deroulement: string,
      commune_principale_de_deroulement: string,
      code_postal_de_la_commune_principale_de_deroulement: string,
      site_internet_du_festival: string,
      discipline_dominante: string,
      periode_principale_de_deroulement_du_festival: string,
      geocodage_xy: {
        lon: number,
        lat: number
      },
    }>
  },
  museums: {
    total_count: number,
    results: Array<{
      region_administrative: string,
      departement: string,
      nom_officiel_du_musee: string,
      url: string,
      telephone: string,
      geolocalisation: {
        lon: number,
        lat: number
      },
    }>
  }
}
