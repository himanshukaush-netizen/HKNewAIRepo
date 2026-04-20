class loginPage {
  constructor(page) {
    this.page = page;
    this.productLink = "//*[@href='/products']";
    this.cartLink = "//li//*[@href='/view_cart']";
    this.loginLink = "//*[@href='/login']";
    this.tcLink = "//li//*[@href='/test_cases']";
    this.tcAPI = "//li//*[@href='/api_list']";
    this.contactUs = "//li//*[@href='/contact_us']";
    this.subscribe = "//*[@id='susbscribe_email']";
    this.subsbutton = "//*[@id='subscribe']";
  }
}
export default loginPage;
