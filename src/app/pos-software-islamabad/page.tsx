import {
  buildCityPosMetadata,
  CityPosPage,
} from "@/components/local/city-pos/city-pos-page";
import { cityPosConfigs } from "@/content/pages/cityPosData";

const config = cityPosConfigs.islamabad;

export const metadata = buildCityPosMetadata(config);

export default function IslamabadPosPage() {
  return <CityPosPage config={config} />;
}
