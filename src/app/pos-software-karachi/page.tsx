import {
  buildCityPosMetadata,
  CityPosPage,
} from "@/components/local/city-pos/city-pos-page";
import { cityPosConfigs } from "@/content/pages/cityPosData";

const config = cityPosConfigs.karachi;

export const metadata = buildCityPosMetadata(config);

export default function KarachiPosPage() {
  return <CityPosPage config={config} />;
}
