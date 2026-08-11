//▸  9. Bill with GST 18%

let price: number = 20000;
let quantity: number = 3;
const gst: number = 18;
let totalprice: number ;
let gstprice: number;

totalprice = price*quantity;
gstprice = totalprice*(gst/100)
console.log("cut off GST  :",gstprice);

let billaomunt:number ;
billaomunt = totalprice +gstprice;
console.log("bill amout with GST is :",billaomunt);




