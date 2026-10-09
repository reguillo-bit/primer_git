import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

// Importar axios
import axios from "axios";
import VueAxios from "vue-axios";

// Importar PrimeVue
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import ButtonPrime from "primevue/button";
import DialogPrime from "primevue/dialog";
import InputText from "primevue/inputtext";
import LabelPrime from "primevue/label";
import SkeletonPrime from "primevue/skeleton";

import MenuComponent from "./components/MenuComponent.vue";
import BannerComponent from "./components/BannerComponent.vue";
import CardComponent from "./components/CardComponent.vue";

const app = createApp(App).use(router);

app.use(VueAxios, axios);

app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
  ripple: true,
  inputStyle: "outlined",
  license: "PRIMEUI-LICENSE-KEY",
});

app.component("ButtonPrime", ButtonPrime);
app.component("DialogPrime", DialogPrime);
app.component("InputText", InputText);
app.component("LabelPrime", LabelPrime);
app.component("SkeletonPrime", SkeletonPrime);
app.component("MenuComponent", MenuComponent);
app.component("BannerComponent", BannerComponent);
app.component("CardComponent", CardComponent);

app.mount("#app");
