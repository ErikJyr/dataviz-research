import { z } from 'zod';

export const variableSchema = z.object({
  code: z.string(),
  values: z.array(z.string()).nonempty(),
  valueTexts: z.array(z.string()).nonempty(),
}).refine(value => value.values.length === value.valueTexts.length, 'Variable labels must match values');
export const housingMetadataSchema = z.object({
  variables: z.tuple([variableSchema, variableSchema, variableSchema]),
});
export const observationSchema = z.string().transform((value, context): number | null => {
  if (['.', '..', '...', ':'].includes(value)) return null;
  if (!/^\d+(\.\d+)?$/.test(value)) {
    context.addIssue({ code: 'custom', message: `Unexpected observation: ${value}` });
    return z.NEVER;
  }
  return Number(value);
});
export const housingDataSchema = z.object({
  data: z.array(z.object({
    key: z.tuple([z.string(), z.string(), z.string()]),
    values: z.tuple([observationSchema]),
  })).nonempty(),
  metadata: z.array(z.object({ updated: z.string(), source: z.string() })).nonempty(),
});
export type HousingMetadata = z.infer<typeof housingMetadataSchema>;
export type HousingData = z.infer<typeof housingDataSchema>;

const nameSchema = z.object({
  values: z.array(z.object({ lang: z.string(), value: z.string() })).nonempty(),
}).transform((name, context): string => {
  const english = name.values.find(value => value.lang === 'en');
  if (!english) {
    context.addIssue({ code: 'custom', message: 'English location name is missing' });
    return z.NEVER;
  }
  return english.value;
});
const stationSchema = z.object({
  totalMaximumPower: z.number().finite().positive(),
  numberOfRefillPoints: z.number().int().positive(),
});
const siteSchema = z.object({
  name: nameSchema,
  locationReference: z.object({
    locAreaLocation: z.object({
      coordinatesForDisplay: z.object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
      }),
      locLocationExtensionG: z.object({
        FacilityLocation: z.object({
          address: z.object({
            addressLine: z.array(z.object({ text: nameSchema })).nonempty(),
          }),
        }),
      }),
    }),
  }),
  energyInfrastructureStation: z.array(stationSchema).nonempty(),
});
export const chargingSchema = z.object({
  payload: z.object({
    aegiEnergyInfrastructureTablePublication: z.object({
      publicationTime: z.string().datetime(),
      energyInfrastructureTable: z.array(z.object({
        energyInfrastructureSite: z.array(siteSchema).nonempty(),
      })).nonempty(),
    }),
  }),
});
export type ChargingData = z.infer<typeof chargingSchema>;
export interface ChargingSite {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  points: number;
  maxPowerKw: number;
}
export function chargingSites(data: ChargingData): ChargingSite[] {
  return data.payload.aegiEnergyInfrastructureTablePublication.energyInfrastructureTable.flatMap(table =>
    table.energyInfrastructureSite.map(site => ({
      name: site.name,
      address: site.locationReference.locAreaLocation.locLocationExtensionG.FacilityLocation.address.addressLine.map(line => line.text).join(', '),
      ...site.locationReference.locAreaLocation.coordinatesForDisplay,
      points: site.energyInfrastructureStation.reduce((total, station) => total + station.numberOfRefillPoints, 0),
      maxPowerKw: Math.max(...site.energyInfrastructureStation.map(station => station.totalMaximumPower)) / 1000,
    })),
  );
}

export const housingUrl = '/health-api/api/v1/en/Andmebaas/05Uuringud/11EPSU/26Eluasemetingimused/EPSU2724.px';
export async function requestJson<T>(url: string, init: RequestInit, schema: z.ZodType<T>): Promise<T> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(20000) });
      const body = await response.text();
      if (!response.ok) throw new Error(`${init.method} ${url}: HTTP ${response.status} ${response.statusText}. Request body: ${init.body ?? '(none)'}. Response: ${body}`);
      if (!response.headers.get('content-type')?.includes('application/json')) {
        throw new Error(`${url}: expected JSON, received ${response.headers.get('content-type')}. Restart npm run dev to load the API proxy. Response: ${body.slice(0, 300)}`);
      }
      return schema.parse(JSON.parse(body));
    } catch (error) {
      if (!(error instanceof Error)) throw error;
      if (attempt === 3) throw error;
      console.warn('API request failed; retrying', { url, method: init.method, attempt, error: error.message });
      await new Promise(resolve => setTimeout(resolve, attempt * 500));
    }
  }
  throw new Error(`Request attempts exhausted: ${url}`);
}
