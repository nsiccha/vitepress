import { VitePressData } from "../shared.js";
import "./data.js";
import { App } from "vue";
import { Router } from "./router.js";
export declare function createApp(): Promise<{
  app: App<any>;
  router: Router;
  data: VitePressData<any>;
}>;