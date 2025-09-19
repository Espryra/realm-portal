export enum Sources {
  CONFIG = "lib/config.json",
}

export interface Config {
  server_ip: string;
  server_port: number;

  name: string;
  subname: string;
}
