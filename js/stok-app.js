
const { createApp } = Vue;

createApp({
  data(){
    return{
      bahanAjar:[...dataBahanAjar],
      upbjjList,
      selectedUPBJJ:"",
      selectedKategori:"",
      sortBy:"judul",
      showWarning:false,
      showEmpty:false,
      errorMsg:"",
      form:{
        kode:"",
        judul:"",
        kategori:"",
        upbjj:"",
        lokasiRak:"",
        qty:0,
        safety:0,
        harga:0,
        catatanHTML:""
      }
    }
  },

  computed:{
    kategoriList(){
      return [...new Set(this.bahanAjar.map(i=>i.kategori))];
    },

    filteredData(){
      let data = [...this.bahanAjar];

      if(this.selectedUPBJJ){
        data = data.filter(i=>i.upbjj === this.selectedUPBJJ);
      }

      if(this.selectedKategori){
        data = data.filter(i=>i.kategori === this.selectedKategori);
      }

      if(this.showWarning){
        data = data.filter(i=>i.qty < i.safety && i.qty > 0);
      }

      if(this.showEmpty){
        data = data.filter(i=>i.qty === 0);
      }

      data.sort((a,b)=>{
        if(this.sortBy === "judul"){
          return a.judul.localeCompare(b.judul);
        }
        return a[this.sortBy] - b[this.sortBy];
      });

      return data;
    }
  },

  watch:{
    selectedUPBJJ(){
      this.selectedKategori = "";
    },

    showEmpty(val){
      if(val){
        this.showWarning = false;
      }
    }
  },

  methods:{
    resetFilter(){
      this.selectedUPBJJ = "";
      this.selectedKategori = "";
      this.showWarning = false;
      this.showEmpty = false;
      this.sortBy = "judul";
    },

    tambahData(){
      if(!this.form.kode || !this.form.judul || !this.form.upbjj){
        this.errorMsg = "Mohon lengkapi data wajib.";
        return;
      }

      this.bahanAjar.push({...this.form});
      this.errorMsg = "";

      this.form = {
        kode:"",
        judul:"",
        kategori:"",
        upbjj:"",
        lokasiRak:"",
        qty:0,
        safety:0,
        harga:0,
        catatanHTML:""
      };
    }
  }
}).mount("#app");
