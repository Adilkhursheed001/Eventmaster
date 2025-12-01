import express from "express";
import stripe from '../stripe.js';

const router = express.Router();



router.post("/create-checkout-session", async (req, res) => {
  try {
    const { amount, eventName,seats,date,venue,seatsQuantity } = req.body;
    
    console.log('checkSeats >' , seats);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      success_url: process.env.FRONTEND_URL + "/success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: process.env.FRONTEND_URL + "/cancel",

      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: eventName,
              description: `Venue: ${venue}, Date: ${date}`,
               metadata: {
              venue: venue,
              date: date,
              seat: JSON.stringify(seats)
           },
              },
            unit_amount: amount * 100, // convert to paise
          },
          quantity: seatsQuantity,
        },
      ],
    });

    res.json({ url: session.url });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});


router.get('/session/:id', async (req,res) => {
   try{
     const session = await stripe.checkout.sessions.retrieve(req.params.id,{
        expand: ["line_items", "line_items.data.price.product"]
     })

      const lineItem = session.line_items.data[0];
      const product = lineItem.price.product;

       res.json({
      eventName: product.name,
      date: product.metadata.date,
      venue: product.metadata.venue,
      seats: JSON.parse(product.metadata.seat || "[]"),
      amount: session.amount_total / 100
    });
   }
    catch(err){
        console.log(err);
        res.status(500).json({error : err.message});
    }

})


export default router;
