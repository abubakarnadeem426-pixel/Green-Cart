import Order from "../models/Order.js";
import Product from "../models/product.js";
import stripe from 'stripe'

//Place Order : api/user/cod


export const placeOrderCOD = async (req, res) => {
  try {
    const userId = req.userId;
    const { address, items } = req.body;
   
    if (!address || !items || items.length === 0) {
    return res.json({ success: 'true', message: "Invalid Data" })
    } 

    
    let amount = 0;
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) continue;
      amount += product.offerPrice * item.quantity;
    }

    //Add Tax Charge 2%

    amount += Math.floor(amount * 0.02);

    await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: 'COD'
    });
    return res.json({ success: true, message: "Order Placed Successfully" });


  } catch (error) {
    console.log(error.message);
    res.json({ success: 'false', message: error.message })
  }
}



   //PlaceOrder Stripe : api/order/stripe


export const placeOrderStripe = async (req, res) => {
  try {
    const userId = req.userId;
    const { address, items } = req.body;
    const {origin} = req.headers;
   
    if (!address || !items || items.length === 0) {
    return res.json({ success: 'true', message: "Invalid Data" })
    } 
    
    let productData = [];
    //Calculate Amount Using Items

    let amount = 0;
    for (const item of items) {
      const product = await Product.findById(item.product);
      productData.push({
        name : product.name,
        price : product.offerPrice,
        quantity : item.quantity
      });
      if (!product) continue;
      amount += product.offerPrice * item.quantity;
    }

    //Add Tax Charge 2%

    amount += Math.floor(amount * 0.02);

     const order =   await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: 'Online'
    });

     
    // Stripe Gateway Initialize

    const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);

    // Create Line Items for Stripe

     const line_items = productData.map((item)=>{
      return{
        price_data:{

        }
      }
     })


    return res.json({ success: true, message: "Order Placed Successfully" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: 'false', message: error.message })
  }
}






//Get Orders By User Id : api/order/user

export const getUserOrders = async (req, res) => {
  try {
    const  userId  = req.userId;
    const orders = await Order.find({
      userId,
      $or: [{ paymentType: 'COD' }, { isPaid: true }]
    }).populate("items.product address").sort({ createdAt: -1 })
    res.json({ success: 'true', orders })
  } catch (error) {
    console.log(error.message);
    res.json({ success: 'false', message: error.message })
  }
}


//Get All Orders (for seller / admin :api/order/seller)

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ paymentType: 'COD' }, { isPaid: true }]
    }).populate("items.product address").sort({ createdAt: -1 })
    res.json({ success: 'true', orders })
  } catch (error) {
    console.log(error.message);
    res.json({ success: 'false', message: error.message })
  }
}
