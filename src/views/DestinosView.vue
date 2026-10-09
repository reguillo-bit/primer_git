<template>
  <main>
    <ButtonPrime severity="danger" variant="outlined" @click="abrirModal">
      Nuevo destino
    </ButtonPrime>

    <DialogPrime
      v-model:visible="open"
      modal
      header="Nuevo destino"
      :style="{ width: '24rem' }"
    >
      <div v-if="loadingForm" class="flex flex-col gap-4">
        <div v-for="n in 3" :key="n" class="flex flex-col gap-1.5">
          <SkeletonPrime width="30%" height="1rem" />
        </div>
      </div>

      <div v-else class="flex flex-col gap-4">
        <div class="flex flex-col gap-1.5">
          <LabelPrime for="nombre">Nombre</LabelPrime>
          <InputText id="nombre" v-model="nuevoDestino.nombre" autofocus />
        </div>
        <div class="flex flex-col gap-1.5">
          <LabelPrime for="precio">Precio</LabelPrime>
          <InputText id="precio" v-model="nuevoDestino.precio" />
        </div>
        <div class="flex flex-col gap-1.5">
          <LabelPrime for="imagen">Imagen</LabelPrime>
          <InputText id="imagen" v-model="nuevoDestino.imagen" />
        </div>
      </div>

      <template #footer>
        <ButtonPrime
          severity="secondary"
          variant="outlined"
          @click="cerrarModal"
        >
          Cancelar
        </ButtonPrime>
        <ButtonPrime :disabled="loadingForm" @click="guardarDestino">
          Guardar
        </ButtonPrime>
      </template>
    </DialogPrime>

    <article v-if="loadingdestinos" class="contenedor" style="gap: 50px">
      <SkeletonPrime v-for="n in 12" :key="n" height="18rem" />
    </article>

    <section v-else class="contenedor">
      <DestinoComponent
        v-for="destino in destinos"
        :key="destino.id"
        :imagen="destino.imagen"
        :nombre="destino.nombre"
        :precio="destino.precio"
      />
    </section>
  </main>
</template>

<script>
import DestinoComponent from "@/components/DestinoComponent.vue";
import SkeletonPrime from "primevue/skeleton";
export default {
  data() {
    return {
      loadingForm: false,
      loadingdestinos: false,
      destinos: [],
      open: false,
      nuevoDestino: {
        nombre: "",
        imagen: "",
        precio: "",
      },
    };
  },
  components: {
    DestinoComponent,
    SkeletonPrime,
  },
  methods: {
    abrirModal() {
      this.loadingForm = true;
      this.open = true;

      setTimeout(() => {
        this.loadingForm = false;
      }, 500);
    },

    cerrarModal() {
      this.open = false;
      this.loadingForm = false;
      this.nuevoDestino = { nombre: "", imagen: "", precio: "" };
    },

    getAllDestinos: async function () {
      this.loadingdestinos = true;

      await this.axios
        .get("https://solincosta.com/apiv2.php?action=getalldestinos")
        .then((response) => {
          this.destinos = response.data.respuesta;
          console.log(this.destinos);
          console.log(response.data);
        })
        .finally(() => {
          this.loadingdestinos = false;
        });
    },

    guardarDestino: async function () {
      this.loadingForm = true;
      try {
        const response = await this.axios.post(
          "https://solincosta.com/apiv2.php?action=savedestino",
          {
            nombre: this.nuevoDestino.nombre,
            imagen: this.nuevoDestino.imagen,
            precio: this.nuevoDestino.precio,
          },
        );

        if (response.data.status) {
          this.open = false;
          this.nuevoDestino = { nombre: "", imagen: "", precio: "" };
          await this.getAllDestinos();
        } else {
          alert("ERROR");
          console.log(response.data);
        }
      } catch (error) {
        console.error(error);
        alert("Error de conexión");
      } finally {
        this.loadingForm = false;
      }
    },
  },
  created() {
    this.getAllDestinos();
  },
};
</script>

<style>
.contenedor {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  width: 95%;
  margin: 1rem auto;
}
</style>
