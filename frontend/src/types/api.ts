export interface HealthStatusResponse {
  status: 'ok' | 'error';
  database: string;
}
