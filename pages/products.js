class product {
  constructor(page) {
    this.page = page;
    this.salesImg = "//*[@id='sale_image']";
    this.searchBox = "//*[@id='search_product']";
    this.srchBtn = "//*[@id='submit_search']";
    this.searchProdCard = "//*[@class='single-products']";
    this.searchProduct = "//*[normalize-space()='Blue Top']";
  }
}
export default product;
