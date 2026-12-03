import {
  buildCityPosMetadata,
  CityPosPage,
} from "@/components/local/city-pos/city-pos-page";
import { cityPosConfigs } from "@/content/pages/cityPosData";

const config = cityPosConfigs.lahore;

export const metadata = buildCityPosMetadata(config);

export default function LahorePosPage() {
  return <CityPosPage config={config} />;
}
