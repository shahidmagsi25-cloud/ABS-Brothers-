
/* ABS BROTHERS - Shared App System */

const ABS = {
  keys: {
    mobiles: "abs_mobiles",
    sales: "abs_sales",
    plans: "abs_plans"
  },

  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  },

  save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  getMobiles() {
    return this.get(this.keys.mobiles);
  },

  saveMobiles(mobiles) {
    this.save(this.keys.mobiles, mobiles);
  },

  getSales() {
    return this.get(this.keys.sales);
  },

  getInstallments() {
    return this.get(this.keys.plans);
  },

  formatPrice(amount) {
    return "Rs. " + Number(amount || 0).toLocaleString("en-PK");
  }
};

window.ABS = ABS;
