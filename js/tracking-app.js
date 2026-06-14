
const { createApp } = Vue;

createApp({
  data(){
    return{
      paket,
      selectedPaket:"",
      errorMsg:"",
      deliveryOrders:[
        {
          nomorDO:"DO2026-001",
          nim:"054481238",
          nama:"Wulan Purnamasari",
          ekspedisi:"JNE Express",
          paket:"PKT01",
          tanggalKirim:"2026-05-24",
          totalHarga:250000
        }
      ],
      form:{
        nomorDO:"",
        nim:"",
        nama:"",
        ekspedisi:"",
        tanggalKirim:new Date().toISOString().split('T')[0]
      }
    }
  },

  computed:{
    paketTerpilih(){
      return this.paket.find(p=>p.kode === this.selectedPaket);
    },

    totalHarga(){
      return this.paketTerpilih ? this.paketTerpilih.harga : 0;
    }
  },

  watch:{
    selectedPaket(){
      console.log("Paket berubah");
    },

    'form.ekspedisi'(){
      console.log("Ekspedisi dipilih");
    }
  },

  mounted(){
    this.generateNomorDO();
  },

  methods:{
    generateNomorDO(){
      const tahun = new Date().getFullYear();
      const no = String(this.deliveryOrders.length + 1).padStart(3,'0');
      this.form.nomorDO = `DO${tahun}-${no}`;
    },

    tambahDO(){
      if(!this.form.nim || !this.form.nama || !this.selectedPaket){
        this.errorMsg = "Semua data wajib diisi.";
        return;
      }

      this.deliveryOrders.push({
        nomorDO:this.form.nomorDO,
        nim:this.form.nim,
        nama:this.form.nama,
        ekspedisi:this.form.ekspedisi,
        paket:this.selectedPaket,
        tanggalKirim:this.form.tanggalKirim,
        totalHarga:this.totalHarga
      });

      this.errorMsg = "";

      this.form = {
        nomorDO:"",
        nim:"",
        nama:"",
        ekspedisi:"",
        tanggalKirim:new Date().toISOString().split('T')[0]
      };

      this.selectedPaket = "";
      this.generateNomorDO();
    }
  }
}).mount("#trackingApp");
