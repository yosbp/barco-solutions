export interface Client {
  name: string;
  lightImage: string;
  darkImage: string;
  url?: string;
}

export const clients: Client[] = [
  {
    name: "Caracas City",
    lightImage: "/img/clients/brands/caracas-city-light.png",
    darkImage: "/img/clients/brands/caracas-city-dark.png",
    url: "https://caracascity.com",
  },
];
